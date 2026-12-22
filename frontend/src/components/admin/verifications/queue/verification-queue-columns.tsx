
// -----------------------------------------------------------------------------
// sisiMove — Verification Queue Columns
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Define column metadata for the verification review queue.
// - Use fields from the established verification API contract.
// - Display aggregate verification status separately from evidence request
//   lifecycle status.
// - Summarize submitted evidence requests and pending review counts.
// - Keep rendering and table-library integration separate.
//
// Important:
// - VerificationRequest belongs to the Verification aggregate.
// - Request approval does not automatically grant aggregate verification.
// - Verification requests do not have an EXPIRED status.
// - Evidence asset access must use an authorized backend flow.
//
// -----------------------------------------------------------------------------

import type {
  VerificationApiResponse,
  VerificationRequestApiType,
} from "@/features/admin/verifications/types/verification-api.types";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export type VerificationQueueColumnKey =
  | "identity"
  | "status"
  | "level"
  | "evidence"
  | "pendingReviews"
  | "createdAt"
  | "lastReviewedAt"
  | "actions";

export interface VerificationQueueColumn {
  key: VerificationQueueColumnKey;
  label: string;
  description: string;
  hideOnMobile?: boolean;
  sortable?: boolean;
}

// -----------------------------------------------------------------------------
// Column definitions
// -----------------------------------------------------------------------------

export const verificationQueueColumns: VerificationQueueColumn[] = [
  {
    key: "identity",
    label: "Identity",
    description: "Identity associated with the verification record",
  },
  {
    key: "status",
    label: "Status",
    description: "Current aggregate verification status",
    sortable: true,
  },
  {
    key: "level",
    label: "Level",
    description: "Current aggregate verification level",
    hideOnMobile: true,
    sortable: true,
  },
  {
    key: "evidence",
    label: "Evidence submissions",
    description:
      "Submitted evidence requests and their individual review statuses",
    hideOnMobile: true,
  },
  {
    key: "pendingReviews",
    label: "Pending reviews",
    description:
      "Number of submitted evidence requests awaiting administrator review",
    sortable: true,
  },
  {
    key: "createdAt",
    label: "Created",
    description: "When the verification record was created",
    sortable: true,
  },
  {
    key: "lastReviewedAt",
    label: "Last reviewed",
    description: "Most recent aggregate review timestamp, when available",
    hideOnMobile: true,
    sortable: true,
  },
  {
    key: "actions",
    label: "Actions",
    description: "Available administrative actions",
  },
];

// -----------------------------------------------------------------------------
// Evidence labels
// -----------------------------------------------------------------------------

const evidenceTypeLabels: Record<VerificationRequestApiType, string> = {
  PROFILE_PHOTO: "Profile photo",
  GOVERNMENT_ID: "Government ID",
  DRIVER_LICENSE: "Driver license",
};

// -----------------------------------------------------------------------------
// Evidence summary
// -----------------------------------------------------------------------------

/**
 * Builds a concise summary of the evidence requests owned by a verification.
 *
 * Displays request-level statuses rather than aggregate-level evidence
 * acceptance booleans.
 *
 * Example:
 * Profile photo: APPROVED · Government ID: PENDING
 */
function getEvidenceSummary(
  verification: VerificationApiResponse,
): string {
  if (verification.requests.length === 0) {
    return "No evidence submitted";
  }

  return verification.requests
    .map(
      (request) =>
        `${evidenceTypeLabels[request.type]}: ${request.status}`,
    )
    .join(" · ");
}

// -----------------------------------------------------------------------------
// Pending review count
// -----------------------------------------------------------------------------

/**
 * Counts individual evidence requests awaiting administrator review.
 *
 * A single verification aggregate may have multiple pending requests.
 */
function getPendingReviewCount(
  verification: VerificationApiResponse,
): number {
  return verification.requests.filter(
    (request) => request.status === "PENDING",
  ).length;
}

// -----------------------------------------------------------------------------
// Field access
// -----------------------------------------------------------------------------

export function getVerificationQueueColumnValue(
  verification: VerificationApiResponse,
  key: VerificationQueueColumnKey,
): string | number | boolean | null {
  switch (key) {
    case "identity":
      return verification.identityPublicId;

    case "status":
      return verification.status;

    case "level":
      return verification.level;

    case "evidence":
      return getEvidenceSummary(verification);

    case "pendingReviews":
      return getPendingReviewCount(verification);

    case "createdAt":
      return verification.createdAt;

    case "lastReviewedAt":
      return verification.lastReviewedAt ?? null;

    case "actions":
      return null;

    default: {
      const exhaustiveCheck: never = key;
      return exhaustiveCheck;
    }
  }
}

export default verificationQueueColumns;
