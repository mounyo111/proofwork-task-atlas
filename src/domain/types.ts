/**
 * ProofWork domain model (frontend + server shared, browser-safe).
 * Mirrors the relational schema planned in docs/database/001_initial_schema.sql.
 * Keep these as plain serialisable shapes: they cross the server-function boundary.
 */

export const EXECUTION_MODES = [
  "physical",
  "regional",
  "countrywide",
  "remote",
  "multi_location",
] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const TASK_STATUSES = [
  "draft",
  "open",
  "assigned",
  "in_progress",
  "submitted",
  "under_review",
  "verified",
  "rejected",
  "disputed",
  "cancelled",
] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

/** Payment state is owned by the payment service only. AI never mutates it. */
export const PAYMENT_STATUSES = [
  "not_initiated",
  "awaiting_integration",
  "pending",
  "completed",
  "failed",
  "reconciled",
] as const;
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const EVIDENCE_TYPES = [
  "geotagged_photo",
  "photo",
  "video",
  "audio",
  "document",
  "written_report",
  "checklist",
] as const;
export type EvidenceType = (typeof EVIDENCE_TYPES)[number];

export const LOCATION_VERIFICATION_POLICIES = [
  "none",
  "self_declared",
  "device_gps_at_submission",
  "gps_and_photo_metadata",
] as const;
export type LocationVerificationPolicy = (typeof LOCATION_VERIFICATION_POLICIES)[number];

export const TASK_CATEGORIES = [
  "field_verification",
  "retail_audit",
  "data_collection",
  "photography",
  "survey",
  "delivery_check",
  "transcription",
  "translation",
  "content_review",
  "community_outreach",
] as const;
export type TaskCategory = (typeof TASK_CATEGORIES)[number];

export const REQUESTER_TYPES = ["organisation", "individual", "ai_agent"] as const;
export type RequesterType = (typeof REQUESTER_TYPES)[number];

/** ISO 639-1 codes. Availability of the UI language is defined in src/i18n/languages.ts. */
export type LanguageCode = "en" | "sw" | "fr" | "ar" | "es" | "pt" | "hi";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface TaskLocation {
  id: string;
  /** ISO 3166-1 alpha-2 */
  country: string;
  /** County / administrative region */
  region?: string;
  /** Town or locality */
  locality?: string;
  /** Human-readable specific place, e.g. a street or landmark */
  label?: string;
  point?: GeoPoint;
  /** Maximum distance (km) a Pioneer's service area may be from this point. */
  maxDistanceKm?: number;
}

export interface EvidenceRequirement {
  type: EvidenceType;
  count: number;
}

export interface Task {
  id: string;
  reference: string;
  title: string;
  description: string;
  category: TaskCategory;
  executionMode: ExecutionMode;
  status: TaskStatus;
  locations: TaskLocation[];
  locationVerification: LocationVerificationPolicy;
  evidence: EvidenceRequirement[];
  workersNeeded: number;
  workersAssigned: number;
  /** ISO timestamp */
  deadline: string;
  estimatedMinutes: number;
  /** Reward per worker in Pi. null = reward not offered in Pi. */
  rewardPi: number | null;
  requiredSkills: string[];
  requiredLanguages: LanguageCode[];
  /** Language the requester wrote the instructions in. Original text is always preserved. */
  originalLanguage: LanguageCode;
  instructions: string;
  requester: { name: string; type: RequesterType };
  /** Every record in stage 1 is sample data and must be labelled as such in the UI. */
  isSample: boolean;
}

export interface ServiceArea {
  id: string;
  label: string;
  country: string;
  region: string;
  /** Approximate centre chosen by the Pioneer — never a live device location. */
  center: GeoPoint;
  radiusKm: number;
}

export interface WorkerProfile {
  id: string;
  displayName: string;
  languages: LanguageCode[];
  skills: string[];
  serviceAreas: ServiceArea[];
  isSample: boolean;
}

export const INELIGIBILITY_REASONS = [
  "outside_country",
  "outside_region",
  "beyond_task_distance",
  "beyond_service_area",
  "language_mismatch",
  "location_incomplete",
] as const;
export type IneligibilityReason = (typeof INELIGIBILITY_REASONS)[number];

export interface EligibilityResult {
  eligible: boolean;
  reasons: IneligibilityReason[];
  /** Approximate distance from the nearest service-area centre, when meaningful. */
  distanceKm: number | null;
  matchedLocationId: string | null;
}

export type Availability = "open" | "full" | "closed";

export interface DiscoveredTask {
  task: Task;
  eligibility: EligibilityResult;
  availability: Availability;
  /** True when coordinates were coarsened because the Pioneer is not eligible. */
  locationCoarsened: boolean;
}

export interface Assignment {
  id: string;
  taskId: string;
  taskReference: string;
  taskTitle: string;
  status: TaskStatus;
  dueAt: string;
  rewardPi: number | null;
  paymentStatus: PaymentStatus;
  isSample: boolean;
}
