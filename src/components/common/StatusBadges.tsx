import { CircleCheck, CircleDot, Clock, Flag, Globe, Lock, Map, MapPin, MapPinned, TriangleAlert, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Badge, type BadgeProps } from "@/components/ui/badge";
import type { Availability, ExecutionMode, PaymentStatus, TaskStatus } from "@/domain/types";

type Variant = NonNullable<BadgeProps["variant"]>;

const TASK_STATUS_VARIANT: Record<TaskStatus, Variant> = {
  draft: "neutral",
  open: "accent",
  assigned: "info",
  in_progress: "info",
  submitted: "warning",
  under_review: "warning",
  verified: "success",
  rejected: "danger",
  disputed: "danger",
  cancelled: "neutral",
};

export function TaskStatusBadge({ status }: { status: TaskStatus }) {
  const { t } = useTranslation();
  return (
    <Badge variant={TASK_STATUS_VARIANT[status]}>
      <CircleDot className="size-3" aria-hidden />
      {t(`taskStatus.${status}`)}
    </Badge>
  );
}

const PAYMENT_VARIANT: Record<PaymentStatus, Variant> = {
  not_initiated: "neutral",
  awaiting_integration: "neutral",
  pending: "warning",
  completed: "success",
  failed: "danger",
  reconciled: "success",
};

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const { t } = useTranslation();
  return (
    <Badge variant={PAYMENT_VARIANT[status]}>
      {status === "awaiting_integration" ? <Lock className="size-3" aria-hidden /> : <Clock className="size-3" aria-hidden />}
      {t(`paymentStatus.${status}`)}
    </Badge>
  );
}

const AVAILABILITY_VARIANT: Record<Availability, Variant> = { open: "success", full: "neutral", closed: "neutral" };

export function AvailabilityBadge({ availability }: { availability: Availability }) {
  const { t } = useTranslation();
  return (
    <Badge variant={AVAILABILITY_VARIANT[availability]}>
      <Users className="size-3" aria-hidden />
      {t(`availability.${availability}`)}
    </Badge>
  );
}

export const EXECUTION_MODE_ICON: Record<ExecutionMode, typeof MapPin> = {
  physical: MapPin,
  regional: Map,
  countrywide: Flag,
  remote: Globe,
  multi_location: MapPinned,
};

export function ExecutionModeBadge({ mode }: { mode: ExecutionMode }) {
  const { t } = useTranslation();
  const Icon = EXECUTION_MODE_ICON[mode];
  return (
    <Badge variant="outline" className="border-border bg-card text-foreground">
      <Icon className="size-3 text-teal-strong" aria-hidden />
      {t(`executionMode.${mode}`)}
    </Badge>
  );
}

export function EligibilityBadge({ eligible }: { eligible: boolean }) {
  const { t } = useTranslation();
  return eligible ? (
    <Badge variant="success">
      <CircleCheck className="size-3" aria-hidden />
      {t("eligibility.eligible")}
    </Badge>
  ) : (
    <Badge variant="neutral">
      <TriangleAlert className="size-3" aria-hidden />
      {t("eligibility.notEligible")}
    </Badge>
  );
}

export function SampleBadge() {
  const { t } = useTranslation();
  return (
    <Badge variant="warning" className="font-mono text-[0.65rem] uppercase tracking-wider">
      {t("common.sampleData")}
    </Badge>
  );
}
