/**
 * Task server functions (modular-monolith "tasks" + "geomatch" services).
 *
 * Stage 1: reads come from clearly-labelled sample data and the acting user is a fixed
 * sample identity. When Lovable Cloud is connected these handlers switch to database
 * queries and derive the user from the authenticated session — never from client input.
 */
import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";

import type { DiscoveredTask, Task, TaskStatus } from "@/domain/types";
import { coarsenPoint } from "@/lib/geomatch/distance";
import { evaluateAvailability, evaluateEligibility } from "@/lib/geomatch/eligibility";
import { validateDraft } from "@/lib/tasks/draft-schema";
import { getSampleAssignments, getSamplePioneer, getSampleTasks } from "@/lib/sample-data.server";

function toDiscovered(task: Task, now: Date): DiscoveredTask {
  const worker = getSamplePioneer();
  const eligibility = evaluateEligibility(task, worker);
  const availability = evaluateAvailability(task, now);
  // Privacy: precise site coordinates are only shared with eligible Pioneers.
  const coarsen = !eligibility.eligible;
  return {
    task: coarsen
      ? {
          ...task,
          locations: task.locations.map(({ label: _label, point, ...rest }) => ({
            ...rest,
            ...(point ? { point: coarsenPoint(point) } : {}),
          })),
        }
      : task,
    eligibility,
    availability,
    locationCoarsened: coarsen && task.locations.some((l) => l.point),
  };
}

/** Pioneer discovery: eligibility is evaluated here on the server, not in the browser. */
export const discoverTasks = createServerFn({ method: "GET" }).handler(async () => {
  const now = new Date();
  const worker = getSamplePioneer();
  const tasks = getSampleTasks(now)
    .filter((t) => t.status === "open")
    .map((t) => toDiscovered(t, now));
  return {
    worker,
    tasks,
    evaluatedAt: now.toISOString(),
    isSampleData: true,
  };
});

export const getPioneerTask = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ taskId: z.string().min(1).max(64) }).parse(input))
  .handler(async ({ data }) => {
    const now = new Date();
    const task = getSampleTasks(now).find((t) => t.id === data.taskId);
    if (!task || task.status === "draft") throw notFound();
    return { ...toDiscovered(task, now), worker: getSamplePioneer(), isSampleData: true };
  });

export const getPioneerOverview = createServerFn({ method: "GET" }).handler(async () => {
  const now = new Date();
  const worker = getSamplePioneer();
  const discovered = getSampleTasks(now)
    .filter((t) => t.status === "open")
    .map((t) => toDiscovered(t, now));
  const assignments = getSampleAssignments(now);
  return {
    worker,
    eligible: discovered.filter((d) => d.eligibility.eligible && d.availability === "open"),
    nearby: discovered
      .filter((d) => d.eligibility.eligible && d.eligibility.distanceKm != null)
      .sort((a, b) => (a.eligibility.distanceKm ?? 0) - (b.eligibility.distanceKm ?? 0)),
    outOfArea: discovered.filter((d) => !d.eligibility.eligible).length,
    assignments,
    isSampleData: true,
  };
});

/** Requester view — scoped to the (sample) requester's own organisation. */
export const getRequesterTasks = createServerFn({ method: "GET" }).handler(async () => {
  const now = new Date();
  const tasks = getSampleTasks(now).filter((t) => t.requester.name === "Sample Retail Co.");
  return { tasks, isSampleData: true };
});

export const getRequesterTask = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ taskId: z.string().min(1).max(64) }).parse(input))
  .handler(async ({ data }) => {
    const task = getSampleTasks(new Date()).find(
      (t) => t.id === data.taskId && t.requester.name === "Sample Retail Co.",
    );
    if (!task) throw notFound();
    return { task, isSampleData: true };
  });

export const getAdminOverview = createServerFn({ method: "GET" }).handler(async () => {
  const tasks = getSampleTasks(new Date());
  const count = (s: TaskStatus[]) => tasks.filter((t) => s.includes(t.status)).length;
  return {
    tasks,
    counts: {
      total: tasks.length,
      open: count(["open"]),
      active: count(["assigned", "in_progress"]),
      awaitingReview: count(["submitted", "under_review"]),
      disputed: count(["disputed"]),
      verified: count(["verified"]),
    },
    byMode: (["physical", "regional", "countrywide", "remote", "multi_location"] as const).map((mode) => ({
      mode,
      count: tasks.filter((t) => t.executionMode === mode).length,
    })),
    isSampleData: true,
  };
});

/**
 * Authoritative server-side validation of a task draft.
 * Publishing is intentionally disabled until the database, auth and payments exist.
 */
export const validateTaskDraft = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => input)
  .handler(async ({ data }) => {
    const result = validateDraft(data);
    if (!result.ok) return { ok: false as const, issues: result.issues };
    return {
      ok: true as const,
      published: false,
      reason: "publishing_not_connected" as const,
      summary: {
        executionMode: result.data.executionMode,
        locations: result.data.locations.length,
        workersNeeded: result.data.workersNeeded,
      },
    };
  });
