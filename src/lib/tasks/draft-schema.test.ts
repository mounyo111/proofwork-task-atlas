import { describe, expect, it } from "vitest";

import { emptyLocation, validateDraft, type TaskDraftInput } from "./draft-schema";

const future = new Date(Date.now() + 3 * 24 * 3600 * 1000).toISOString();

const base: TaskDraftInput = {
  title: "Verify storefront signage",
  description: "Photograph the storefront and confirm the sign matches the brand guide.",
  category: "field_verification",
  executionMode: "remote",
  locations: [],
  regions: [],
  locationVerification: "none",
  evidence: [{ type: "photo", count: 2 }],
  workersNeeded: 1,
  deadline: future,
  rewardPi: null,
  preferredLanguage: "en",
  additionalInstructions: "",
};

describe("Task draft rules", () => {
  it("a remote task does not require a physical address", () => {
    expect(validateDraft(base).ok).toBe(true);
  });

  it("a physical task requires region, locality, coordinates and a maximum distance", () => {
    const r = validateDraft({ ...base, executionMode: "physical", locationVerification: "self_declared", locations: [{ ...emptyLocation(), maxDistanceKm: null }] });
    expect(r.ok).toBe(false);
    if (r.ok) return;
    const paths = r.issues.map((i) => i.path);
    expect(paths).toEqual(expect.arrayContaining(["locations.0.region", "locations.0.locality", "locations.0.lat", "locations.0.maxDistanceKm"]));
  });

  it("a physical task cannot use the 'no location verification' policy", () => {
    const r = validateDraft({
      ...base,
      executionMode: "physical",
      locationVerification: "none",
      locations: [{ ...emptyLocation(), region: "Nairobi", locality: "Westlands", lat: -1.26, lng: 36.8, maxDistanceKm: 5 }],
    });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.issues.map((i) => i.path)).toContain("locationVerification");
  });

  it("a regional task requires at least one region", () => {
    const r = validateDraft({ ...base, executionMode: "regional", locations: [emptyLocation()], regions: [] });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.issues.map((i) => i.path)).toContain("regions");
  });

  it("a multi-location task requires at least two sites", () => {
    const site = { ...emptyLocation(), region: "Nairobi", locality: "Westlands", lat: -1.26, lng: 36.8, maxDistanceKm: 5 };
    const r = validateDraft({ ...base, executionMode: "multi_location", locationVerification: "self_declared", locations: [site] });
    expect(r.ok).toBe(false);
  });

  it("the deadline must be at least one hour in the future", () => {
    const r = validateDraft({ ...base, deadline: new Date(Date.now() + 10 * 60 * 1000).toISOString() });
    expect(r.ok).toBe(false);
  });

  it("at least one evidence requirement is needed", () => {
    expect(validateDraft({ ...base, evidence: [] }).ok).toBe(false);
  });
});
