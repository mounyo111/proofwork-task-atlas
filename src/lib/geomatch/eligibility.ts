/**
 * GeoMatch eligibility rules.
 *
 * Pure and deterministic so the same rules run in server functions today and can be
 * mirrored by PostGIS queries later (ST_DWithin on task_locations / worker_service_areas).
 * The UI must never be the only place these rules are applied.
 */
import type {
  Availability,
  EligibilityResult,
  IneligibilityReason,
  Task,
  TaskLocation,
  WorkerProfile,
} from "@/domain/types";
import { distanceKm } from "./distance";

function languageOk(task: Task, worker: WorkerProfile): boolean {
  if (task.requiredLanguages.length === 0) return true;
  return task.requiredLanguages.some((l) => worker.languages.includes(l));
}

function normaliseRegion(value: string | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

function evaluatePointLocations(
  locations: TaskLocation[],
  worker: WorkerProfile,
): Omit<EligibilityResult, "eligible"> & { geoOk: boolean } {
  const withPoints = locations.filter((l) => l.point && l.maxDistanceKm != null);
  if (withPoints.length === 0) {
    return { geoOk: false, reasons: ["location_incomplete"], distanceKm: null, matchedLocationId: null };
  }

  let best: { d: number; loc: TaskLocation; withinTask: boolean; withinArea: boolean } | null = null;
  let anySameCountry = false;

  for (const loc of withPoints) {
    for (const area of worker.serviceAreas) {
      if (area.country !== loc.country) continue;
      if (!loc.point) continue;
      anySameCountry = true;
      const d = distanceKm(area.center, loc.point);
      const withinTask = d <= (loc.maxDistanceKm ?? 0);
      const withinArea = d <= area.radiusKm;
      const candidateOk = withinTask && withinArea;
      const bestOk = best ? best.withinTask && best.withinArea : false;
      // Prefer an eligible pairing; among equals, prefer the closest.
      if (!best || (candidateOk && !bestOk) || (candidateOk === bestOk && d < best.d)) {
        best = { d, loc, withinTask, withinArea };
      }
    }
  }

  if (!anySameCountry || !best) {
    return { geoOk: false, reasons: ["outside_country"], distanceKm: null, matchedLocationId: null };
  }

  const reasons: IneligibilityReason[] = [];
  if (!best.withinTask) reasons.push("beyond_task_distance");
  if (!best.withinArea) reasons.push("beyond_service_area");
  const distance = Math.round(best.d * 10) / 10;
  return {
    geoOk: reasons.length === 0,
    reasons,
    distanceKm: distance,
    matchedLocationId: reasons.length === 0 ? best.loc.id : null,
  };
}

export function evaluateEligibility(task: Task, worker: WorkerProfile): EligibilityResult {
  const reasons: IneligibilityReason[] = [];
  let distance: number | null = null;
  let matchedLocationId: string | null = null;

  const workerCountries = new Set(worker.serviceAreas.map((a) => a.country));

  switch (task.executionMode) {
    case "remote":
      // Remote work is never restricted by geography.
      break;

    case "countrywide": {
      const country = task.locations[0]?.country;
      if (!country) reasons.push("location_incomplete");
      else if (!workerCountries.has(country)) reasons.push("outside_country");
      else matchedLocationId = task.locations[0]?.id ?? null;
      break;
    }

    case "regional": {
      const regional = task.locations.filter((l) => l.country && l.region);
      if (regional.length === 0) {
        reasons.push("location_incomplete");
        break;
      }
      const sameCountry = regional.filter((l) => workerCountries.has(l.country));
      if (sameCountry.length === 0) {
        reasons.push("outside_country");
        break;
      }
      const match = sameCountry.find((l) =>
        worker.serviceAreas.some(
          (a) => a.country === l.country && normaliseRegion(a.region) === normaliseRegion(l.region),
        ),
      );
      if (!match) reasons.push("outside_region");
      else matchedLocationId = match.id;
      break;
    }

    case "physical":
    case "multi_location": {
      const locations = task.executionMode === "physical" ? task.locations.slice(0, 1) : task.locations;
      const r = evaluatePointLocations(locations, worker);
      reasons.push(...r.reasons);
      distance = r.distanceKm;
      matchedLocationId = r.matchedLocationId;
      break;
    }
  }

  if (!languageOk(task, worker)) reasons.push("language_mismatch");

  return { eligible: reasons.length === 0, reasons, distanceKm: distance, matchedLocationId };
}

export function evaluateAvailability(task: Task, now: Date): Availability {
  if (task.status !== "open" || new Date(task.deadline).getTime() <= now.getTime()) return "closed";
  if (task.workersAssigned >= task.workersNeeded) return "full";
  return "open";
}
