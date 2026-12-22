
// -----------------------------------------------------------------------------
// sisiMove — Verification Overview Cards
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Summarize verification records by aggregate status.
// - Summarize submitted evidence requests awaiting admin review.
// - Present consistent overview metrics for the admin verification workspace.
// - Remain presentational; data fetching belongs in the parent or query hook.
//
// Important:
// - Aggregate status and evidence request status are separate lifecycles.
// - Pending evidence reviews count requests with PENDING status.
// - Approved evidence requests do not automatically grant verification.
// - Metrics represent the supplied dataset, not necessarily all platform data.
//
// -----------------------------------------------------------------------------

"use client";

import { Card, Skeleton } from "@/components/ui";

import type {
  VerificationApiResponse,
} from "@/features/admin/verifications/types/verification-api.types";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface VerificationOverviewCardsProps {
  verifications: VerificationApiResponse[];
  isLoading?: boolean;
  className?: string;
}

interface OverviewMetric {
  label: string;
  value: number;
  description: string;
  tone: "default" | "warning" | "success" | "danger";
}

// -----------------------------------------------------------------------------
// Metric styling
// -----------------------------------------------------------------------------

const toneClasses: Record<OverviewMetric["tone"], string> = {
  default: "text-[var(--foreground)]",
  warning: "text-[var(--warning)]",
  success: "text-[var(--success)]",
  danger: "text-[var(--danger)]",
};

// -----------------------------------------------------------------------------
// Loading state
// -----------------------------------------------------------------------------

function VerificationOverviewCardsSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      aria-label="Loading verification overview"
      role="status"
      className={[
        "grid",
        "grid-cols-1",
        "gap-4",
        "sm:grid-cols-2",
        "xl:grid-cols-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="sr-only">
        Loading verification overview…
      </span>

      {Array.from({ length: 5 }, (_, index) => (
        <Card key={index} padding="md">
          <div className="space-y-3">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-40 max-w-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Metric calculation
// -----------------------------------------------------------------------------

function getVerificationOverviewMetrics(
  verifications: VerificationApiResponse[],
): OverviewMetric[] {
  const total = verifications.length;

  // ---------------------------------------------------------------------------
  // Aggregate-level metrics
  // ---------------------------------------------------------------------------

  const pendingVerifications = verifications.filter(
    (item) => item.status === "PENDING",
  ).length;

  const verified = verifications.filter(
    (item) => item.status === "VERIFIED",
  ).length;

  const rejected = verifications.filter(
    (item) => item.status === "REJECTED",
  ).length;

  // ---------------------------------------------------------------------------
  // Request-level metrics
  // ---------------------------------------------------------------------------

  // Count individual evidence requests awaiting administrator review.
  // One verification aggregate may own multiple pending requests.
  const pendingEvidenceReviews = verifications.reduce(
    (totalRequests, verification) => {
      const pendingRequests = verification.requests.filter(
        (request) => request.status === "PENDING",
      ).length;

      return totalRequests + pendingRequests;
    },
    0,
  );

  return [
    {
      label: "Total verifications",
      value: total,
      description: "Records in the loaded dataset",
      tone: "default",
    },
    {
      label: "Pending verifications",
      value: pendingVerifications,
      description: "Awaiting an aggregate-level decision",
      tone: "warning",
    },
    {
      label: "Pending evidence reviews",
      value: pendingEvidenceReviews,
      description: "Submitted evidence requests awaiting review",
      tone: "warning",
    },
    {
      label: "Verified",
      value: verified,
      description: "Successfully verified records",
      tone: "success",
    },
    {
      label: "Rejected",
      value: rejected,
      description: "Records marked as rejected",
      tone: "danger",
    },
  ];
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function VerificationOverviewCards({
  verifications,
  isLoading = false,
  className,
}: VerificationOverviewCardsProps) {
  if (isLoading) {
    return (
      <VerificationOverviewCardsSkeleton
        className={className}
      />
    );
  }

  const metrics = getVerificationOverviewMetrics(verifications);

  return (
    <div
      className={[
        "grid",
        "grid-cols-1",
        "gap-4",
        "sm:grid-cols-2",
        "xl:grid-cols-5",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {metrics.map((metric) => (
        <Card key={metric.label} padding="md">
          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--foreground-secondary)]">
              {metric.label}
            </p>

            <p
              className={[
                "text-3xl",
                "font-semibold",
                "tracking-tight",
                toneClasses[metric.tone],
              ].join(" ")}
            >
              {metric.value.toLocaleString()}
            </p>

            <p className="text-xs leading-5 text-[var(--foreground-muted)]">
              {metric.description}
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default VerificationOverviewCards;
