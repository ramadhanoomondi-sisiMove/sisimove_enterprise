
// -----------------------------------------------------------------------------
// sisiMove — Verification Queue Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render verification records in an accessible table.
// - Display aggregate verification status and level.
// - Display submitted evidence requests and their individual review statuses.
// - Display the number of evidence requests awaiting administrator review.
// - Display verification timestamps.
// - Support loading, empty, and error states.
// - Delegate record navigation to the parent component.
// - Perform no API calls or verification mutations.
//
// Important:
// - VerificationRequest belongs to its owning Verification aggregate.
// - Request approval does not automatically grant aggregate verification.
// - Only PENDING requests count as awaiting administrator review.
// - Evidence assets are not accessed directly by this component.
//
// -----------------------------------------------------------------------------

"use client";

import {
  VerificationStatusBadge,
  VerificationLevelBadge,
} from "../primitives";

import {
  VerificationQueueSkeleton,
  VerificationEmptyState,
  VerificationErrorState,
} from "../feedback";

import {
  getVerificationQueueColumnValue,
  verificationQueueColumns,
} from "./verification-queue-columns";

import type {
  VerificationApiResponse,
  VerificationRequestApiStatus,
  VerificationRequestApiType,
} from "@/features/admin/verifications/types/verification-api.types";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface VerificationQueueTableProps {
  verifications: VerificationApiResponse[];
  isLoading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  onOpenVerification?: (
    verification: VerificationApiResponse,
  ) => void;
  className?: string;
}

// -----------------------------------------------------------------------------
// Formatting
// -----------------------------------------------------------------------------

function formatDate(
  value: string | null | undefined,
): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

// -----------------------------------------------------------------------------
// Evidence labels
// -----------------------------------------------------------------------------

const evidenceTypeLabels: Record<
  VerificationRequestApiType,
  string
> = {
  PROFILE_PHOTO: "Profile photo",
  GOVERNMENT_ID: "Government ID",
  DRIVER_LICENSE: "Driver license",
};

// -----------------------------------------------------------------------------
// Request status presentation
// -----------------------------------------------------------------------------

const requestStatusClasses: Record<
  VerificationRequestApiStatus,
  string
> = {
  PENDING: [
    "border-[var(--warning)]/30",
    "bg-[var(--warning)]/10",
    "text-[var(--warning)]",
  ].join(" "),

  APPROVED: [
    "border-[var(--success)]/30",
    "bg-[var(--success)]/10",
    "text-[var(--success)]",
  ].join(" "),

  REJECTED: [
    "border-[var(--danger)]/30",
    "bg-[var(--danger)]/10",
    "text-[var(--danger)]",
  ].join(" "),

  CANCELLED: [
    "border-[var(--border)]",
    "bg-[var(--background-muted)]",
    "text-[var(--foreground-secondary)]",
  ].join(" "),
};

function EvidenceRequestStatus({
  status,
}: {
  status: VerificationRequestApiStatus;
}) {
  return (
    <span
      className={[
        "inline-flex",
        "min-h-5",
        "items-center",
        "rounded-full",
        "border",
        "px-2",
        "py-0.5",
        "text-[10px]",
        "font-semibold",
        "uppercase",
        "tracking-wide",
        requestStatusClasses[status],
      ].join(" ")}
    >
      {status}
    </span>
  );
}

// -----------------------------------------------------------------------------
// Evidence summary
// -----------------------------------------------------------------------------

function EvidenceSummary({
  verification,
}: {
  verification: VerificationApiResponse;
}) {
  const requests = verification.requests;

  if (requests.length === 0) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        No evidence submitted
      </span>
    );
  }

  return (
    <div
      className="min-w-[190px] space-y-2"
      aria-label={`${requests.length} evidence requests submitted`}
    >
      {requests.map((request) => (
        <div
          key={request.publicId}
          className="space-y-1"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--foreground)]">
              {evidenceTypeLabels[request.type]}
            </span>

            <EvidenceRequestStatus status={request.status} />
          </div>

          <p className="break-all text-[10px] text-[var(--foreground-muted)]">
            {request.publicId}
          </p>
        </div>
      ))}
    </div>
  );
}

// -----------------------------------------------------------------------------
// Pending review count
// -----------------------------------------------------------------------------

function PendingReviewCount({
  count,
}: {
  count: number;
}) {
  if (count === 0) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        0
      </span>
    );
  }

  return (
    <span
      aria-label={`${count} evidence requests awaiting review`}
      className={[
        "inline-flex",
        "min-w-7",
        "min-h-7",
        "items-center",
        "justify-center",
        "rounded-full",
        "border",
        "border-[var(--warning)]/30",
        "bg-[var(--warning)]/10",
        "px-2",
        "text-xs",
        "font-semibold",
        "tabular-nums",
        "text-[var(--warning)]",
      ].join(" ")}
    >
      {count.toLocaleString()}
    </span>
  );
}

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export function VerificationQueueTable({
  verifications,
  isLoading = false,
  error = null,
  onRetry,
  onOpenVerification,
  className,
}: VerificationQueueTableProps) {
  if (isLoading) {
    return (
      <VerificationQueueSkeleton className={className} />
    );
  }

  if (error) {
    return (
      <VerificationErrorState
        description={error}
        onRetry={onRetry}
        className={className}
      />
    );
  }

  if (verifications.length === 0) {
    return (
      <VerificationEmptyState
        title="No verification records"
        description="There are no verification records to display."
        className={className}
      />
    );
  }

  const columns = verificationQueueColumns;

  return (
    <div
      className={[
        "w-full",
        "overflow-hidden",
        "rounded-[var(--radius-lg)]",
        "border",
        "border-[var(--border)]",
        "bg-[var(--surface)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left">
          <caption className="sr-only">
            Verification review queue showing aggregate verification
            status and individual evidence request review statuses.
          </caption>

          {/* ----------------------------------------------------------------- */}
          {/* Table header */}
          {/* ----------------------------------------------------------------- */}

          <thead className="bg-[var(--background-muted)]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  title={column.description}
                  className={[
                    "px-4",
                    "py-3",
                    "text-xs",
                    "font-semibold",
                    "uppercase",
                    "tracking-wide",
                    "text-[var(--foreground-secondary)]",
                    column.hideOnMobile
                      ? "hidden md:table-cell"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>

          {/* ----------------------------------------------------------------- */}
          {/* Table body */}
          {/* ----------------------------------------------------------------- */}

          <tbody className="divide-y divide-[var(--border-subtle)]">
            {verifications.map((verification) => {
              const pendingReviewCount =
                getVerificationQueueColumnValue(
                  verification,
                  "pendingReviews",
                );

              return (
                <tr
                  key={verification.publicId}
                  className={[
                    "transition-colors",
                    "hover:bg-[var(--background-subtle)]",
                  ].join(" ")}
                >
                  {/* ------------------------------------------------------- */}
                  {/* Identity */}
                  {/* ------------------------------------------------------- */}

                  <td className="px-4 py-4">
                    <div className="min-w-0 space-y-1">
                      <p className="break-all text-sm font-medium text-[var(--foreground)]">
                        {verification.identityPublicId}
                      </p>

                      <p className="break-all text-xs text-[var(--foreground-muted)]">
                        {verification.publicId}
                      </p>
                    </div>
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Aggregate status */}
                  {/* ------------------------------------------------------- */}

                  <td className="px-4 py-4">
                    <VerificationStatusBadge
                      status={verification.status}
                    />
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Verification level */}
                  {/* ------------------------------------------------------- */}

                  <td className="hidden px-4 py-4 md:table-cell">
                    <VerificationLevelBadge
                      level={verification.level}
                    />
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Evidence requests */}
                  {/* ------------------------------------------------------- */}

                  <td className="hidden px-4 py-4 md:table-cell">
                    <EvidenceSummary
                      verification={verification}
                    />
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Pending evidence reviews */}
                  {/* ------------------------------------------------------- */}

                  <td className="px-4 py-4">
                    <PendingReviewCount
                      count={
                        typeof pendingReviewCount === "number"
                          ? pendingReviewCount
                          : 0
                      }
                    />
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Created date */}
                  {/* ------------------------------------------------------- */}

                  <td className="px-4 py-4 text-sm text-[var(--foreground-secondary)]">
                    {formatDate(verification.createdAt)}
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Last reviewed */}
                  {/* ------------------------------------------------------- */}

                  <td className="hidden px-4 py-4 text-sm text-[var(--foreground-secondary)] md:table-cell">
                    {formatDate(verification.lastReviewedAt)}
                  </td>

                  {/* ------------------------------------------------------- */}
                  {/* Actions */}
                  {/* ------------------------------------------------------- */}

                  <td className="px-4 py-4">
                    {onOpenVerification ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenVerification(verification)
                        }
                        className={[
                          "inline-flex",
                          "min-h-9",
                          "items-center",
                          "justify-center",
                          "rounded-[var(--radius-md)]",
                          "px-3",
                          "text-sm",
                          "font-medium",
                          "text-[var(--brand)]",
                          "transition-colors",
                          "hover:bg-[var(--brand-soft)]",
                          "focus-visible:outline-2",
                          "focus-visible:outline-[var(--brand)]",
                          "focus-visible:outline-offset-2",
                        ].join(" ")}
                        aria-label={`View verification ${verification.publicId}`}
                      >
                        Review
                      </button>
                    ) : (
                      <span className="text-sm text-[var(--foreground-muted)]">
                        —
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Table footer */}
      {/* ------------------------------------------------------------------- */}

      <div className="border-t border-[var(--border-subtle)] px-4 py-3">
        <p className="text-xs text-[var(--foreground-muted)]">
          Showing {verifications.length.toLocaleString()}{" "}
          {verifications.length === 1 ? "record" : "records"}
        </p>
      </div>
    </div>
  );
}

export default VerificationQueueTable;
