import { describe, expect, it } from "vitest";

import type { Task, WorkerProfile } from "@/domain/types";
import { evaluateAvailability, evaluateEligibility } from "./eligibility";

const NAIROBI_CBD = { lat: -1.2864, lng: 36.8172 };
const WESTLANDS = { lat: -1.2648, lng: 36.804 };
const KAMPALA = { lat: 0.3136, lng: 32.5811 };

function task(overrides: Partial<Task>): Task {
  return {
    id: "t1",
    reference: "PW-TEST",
    title: "Test",
    description: "Test task",
    category: "field_verification",
    executionMode: "physical",
    status: "open",
    locations: [
      { id: "l1", country: "KE", region: "Nairobi", locality: "Westlands", point: WESTLANDS, maxDistanceKm: 5 },
    ],
    locationVerification: "device_gps_at_submission",
    evidence: [{ type: "geotagged_photo", count: 2 }],
    workersNeeded: 2,
    workersAssigned: 0,
    deadline: "2030-01-01T00:00:00.000Z",
    estimatedMinutes: 30,
    rewardPi: 1,
    requiredSkills: [],
    requiredLanguages: [],
    originalLanguage: "en",
    instructions: "",
    requester: { name: "Test", type: "organisation" },
    isSample: true,
    ...overrides,
  };
}

const nairobiWorker: WorkerProfile = {
  id: "w1",
  displayName: "Nairobi Pioneer",
  languages: ["en", "sw"],
  skills: [],
  serviceAreas: [
    { id: "a1", label: "CBD", country: "KE", region: "Nairobi", center: NAIROBI_CBD, radiusKm: 15 },
  ],
  isSample: true,
};

const kampalaWorker: WorkerProfile = {
  ...nairobiWorker,
  id: "w2",
  serviceAreas: [
    { id: "a2", label: "Kampala", country: "UG", region: "Kampala", center: KAMPALA, radiusKm: 50 },
  ],
};

describe("GeoMatch eligibility", () => {
  it("a physical Nairobi task is not eligible for a Pioneer in Uganda", () => {
    const r = evaluateEligibility(task({}), kampalaWorker);
    expect(r.eligible).toBe(false);
    expect(r.reasons).toContain("outside_country");
  });

  it("a physical task is eligible when the Pioneer's area is within the task's maximum distance", () => {
    const r = evaluateEligibility(task({}), nairobiWorker);
    expect(r.eligible).toBe(true);
    expect(r.distanceKm).toBeGreaterThan(2);
    expect(r.distanceKm).toBeLessThan(5);
  });

  it("a physical task beyond its maximum eligible distance is not eligible", () => {
    const t = task({
      locations: [{ id: "l1", country: "KE", region: "Nairobi", point: WESTLANDS, maxDistanceKm: 1 }],
    });
    const r = evaluateEligibility(t, nairobiWorker);
    expect(r.eligible).toBe(false);
    expect(r.reasons).toContain("beyond_task_distance");
  });

  it("a physical task outside the Pioneer's own service radius is not eligible", () => {
    const worker = {
      ...nairobiWorker,
      serviceAreas: [{ ...nairobiWorker.serviceAreas[0]!, radiusKm: 1 }],
    };
    const r = evaluateEligibility(task({ locations: [{ id: "l1", country: "KE", point: WESTLANDS, maxDistanceKm: 50 }] }), worker);
    expect(r.eligible).toBe(false);
    expect(r.reasons).toContain("beyond_service_area");
  });

  it("a physical task without coordinates is never treated as eligible", () => {
    const r = evaluateEligibility(task({ locations: [{ id: "l1", country: "KE" }] }), nairobiWorker);
    expect(r.eligible).toBe(false);
    expect(r.reasons).toContain("location_incomplete");
  });

  it("remote tasks are not restricted by geography", () => {
    const r = evaluateEligibility(task({ executionMode: "remote", locations: [] }), kampalaWorker);
    expect(r.eligible).toBe(true);
  });

  it("countrywide tasks require a service area in the same country", () => {
    const t = task({ executionMode: "countrywide", locations: [{ id: "l1", country: "KE" }] });
    expect(evaluateEligibility(t, nairobiWorker).eligible).toBe(true);
    expect(evaluateEligibility(t, kampalaWorker).reasons).toContain("outside_country");
  });

  it("regional tasks require a service area in the same region", () => {
    const kisumu = task({ executionMode: "regional", locations: [{ id: "l1", country: "KE", region: "Kisumu" }] });
    const nairobi = task({ executionMode: "regional", locations: [{ id: "l1", country: "KE", region: "Nairobi" }] });
    expect(evaluateEligibility(kisumu, nairobiWorker).reasons).toContain("outside_region");
    expect(evaluateEligibility(nairobi, nairobiWorker).eligible).toBe(true);
  });

  it("multi-location tasks are eligible when any one site is within range", () => {
    const t = task({
      executionMode: "multi_location",
      locations: [
        { id: "far", country: "KE", point: { lat: -4.0435, lng: 39.6682 }, maxDistanceKm: 5 },
        { id: "near", country: "KE", point: WESTLANDS, maxDistanceKm: 5 },
      ],
    });
    const r = evaluateEligibility(t, nairobiWorker);
    expect(r.eligible).toBe(true);
    expect(r.matchedLocationId).toBe("near");
  });

  it("tasks requiring a language the Pioneer does not speak are not eligible", () => {
    const r = evaluateEligibility(task({ executionMode: "remote", locations: [], requiredLanguages: ["fr"] }), nairobiWorker);
    expect(r.eligible).toBe(false);
    expect(r.reasons).toContain("language_mismatch");
  });
});

describe("Task availability", () => {
  const now = new Date("2029-06-01T00:00:00.000Z");

  it("is full when every worker slot is taken", () => {
    expect(evaluateAvailability(task({ workersNeeded: 2, workersAssigned: 2 }), now)).toBe("full");
  });

  it("is closed once the deadline has passed", () => {
    expect(evaluateAvailability(task({ deadline: "2029-05-31T23:59:00.000Z" }), now)).toBe("closed");
  });

  it("is open when slots remain before the deadline", () => {
    expect(evaluateAvailability(task({}), now)).toBe("open");
  });
});
