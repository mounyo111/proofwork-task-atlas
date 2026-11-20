/**
 * Task draft validation. Shared by the creation wizard (instant feedback) and the
 * server function (authoritative). Error messages are i18n keys under "validation.*".
 */
import { z } from "zod";

import {
  EVIDENCE_TYPES,
  EXECUTION_MODES,
  LOCATION_VERIFICATION_POLICIES,
  TASK_CATEGORIES,
} from "@/domain/types";

const AVAILABLE_TASK_LANGUAGES = ["en", "sw"] as const;

export const draftLocationSchema = z.object({
  country: z.string().trim().length(2, "validation.country"),
  region: z.string().trim().max(80).optional().default(""),
  locality: z.string().trim().max(80).optional().default(""),
  label: z.string().trim().max(160).optional().default(""),
  lat: z.number().min(-90).max(90).nullable().default(null),
  lng: z.number().min(-180).max(180).nullable().default(null),
  maxDistanceKm: z.number().min(0.1).max(200).nullable().default(null),
});
export type DraftLocation = z.infer<typeof draftLocationSchema>;

export const taskDraftSchema = z
  .object({
    title: z.string().trim().min(8, "validation.titleLength").max(120, "validation.titleLength"),
    description: z
      .string()
      .trim()
      .min(20, "validation.descriptionLength")
      .max(2000, "validation.descriptionLength"),
    category: z.enum(TASK_CATEGORIES, { message: "validation.category" }),
    executionMode: z.enum(EXECUTION_MODES, { message: "validation.executionMode" }),
    locations: z.array(draftLocationSchema).max(25),
    regions: z.array(z.string().trim().min(1)).max(50).default([]),
    locationVerification: z.enum(LOCATION_VERIFICATION_POLICIES),
    evidence: z
      .array(z.object({ type: z.enum(EVIDENCE_TYPES), count: z.number().int().min(1).max(20) }))
      .min(1, "validation.evidence"),
    workersNeeded: z.number().int("validation.workers").min(1, "validation.workers").max(1000, "validation.workers"),
    deadline: z.string().min(1, "validation.deadline"),
    rewardPi: z.number().min(0, "validation.reward").max(100000, "validation.reward").nullable(),
    preferredLanguage: z.enum(AVAILABLE_TASK_LANGUAGES),
    additionalInstructions: z.string().trim().max(2000).default(""),
  })
  .superRefine((d, ctx) => {
    const deadline = Date.parse(d.deadline);
    if (Number.isNaN(deadline) || deadline < Date.now() + 60 * 60 * 1000) {
      ctx.addIssue({ code: "custom", path: ["deadline"], message: "validation.deadline" });
    }

    const requirePoint = (loc: DraftLocation | undefined, i: number) => {
      if (!loc) {
        ctx.addIssue({ code: "custom", path: ["locations", i], message: "validation.locationRequired" });
        return;
      }
      if (!loc.region) ctx.addIssue({ code: "custom", path: ["locations", i, "region"], message: "validation.region" });
      if (!loc.locality)
        ctx.addIssue({ code: "custom", path: ["locations", i, "locality"], message: "validation.locality" });
      if (loc.lat == null || loc.lng == null)
        ctx.addIssue({ code: "custom", path: ["locations", i, "lat"], message: "validation.coordinates" });
      if (loc.maxDistanceKm == null)
        ctx.addIssue({ code: "custom", path: ["locations", i, "maxDistanceKm"], message: "validation.maxDistance" });
    };

    switch (d.executionMode) {
      case "remote":
        break;
      case "countrywide":
        if (!d.locations[0]?.country)
          ctx.addIssue({ code: "custom", path: ["locations", 0, "country"], message: "validation.country" });
        break;
      case "regional":
        if (!d.locations[0]?.country)
          ctx.addIssue({ code: "custom", path: ["locations", 0, "country"], message: "validation.country" });
        if (d.regions.length === 0)
          ctx.addIssue({ code: "custom", path: ["regions"], message: "validation.regions" });
        break;
      case "physical":
        requirePoint(d.locations[0], 0);
        break;
      case "multi_location":
        if (d.locations.length < 2)
          ctx.addIssue({ code: "custom", path: ["locations"], message: "validation.multiLocation" });
        d.locations.forEach((l, i) => requirePoint(l, i));
        break;
    }

    if ((d.executionMode === "physical" || d.executionMode === "multi_location") && d.locationVerification === "none") {
      ctx.addIssue({ code: "custom", path: ["locationVerification"], message: "validation.verificationPolicy" });
    }
  });

export type TaskDraftInput = z.input<typeof taskDraftSchema>;
export type TaskDraft = z.output<typeof taskDraftSchema>;

export const WIZARD_STEPS = ["basics", "location", "requirements", "reward", "preview"] as const;
export type WizardStep = (typeof WIZARD_STEPS)[number];

const STEP_FIELDS: Record<WizardStep, string[]> = {
  basics: ["title", "description", "category"],
  location: ["executionMode", "locations", "regions", "locationVerification"],
  requirements: ["evidence", "workersNeeded", "deadline"],
  reward: ["rewardPi", "preferredLanguage", "additionalInstructions"],
  preview: [],
};

export interface FieldIssue {
  path: string;
  message: string;
}

export function validateDraft(input: unknown): { ok: true; data: TaskDraft } | { ok: false; issues: FieldIssue[] } {
  const r = taskDraftSchema.safeParse(input);
  if (r.success) return { ok: true, data: r.data };
  return {
    ok: false,
    issues: r.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
  };
}

export function issuesForStep(step: WizardStep, issues: FieldIssue[]): FieldIssue[] {
  if (step === "preview") return issues;
  const fields = STEP_FIELDS[step];
  return issues.filter((i) => fields.some((f) => i.path === f || i.path.startsWith(`${f}.`)));
}

export function emptyLocation(country = "KE"): DraftLocation {
  return { country, region: "", locality: "", label: "", lat: null, lng: null, maxDistanceKm: 5 };
}
