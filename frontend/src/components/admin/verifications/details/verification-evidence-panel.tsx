
"use client";

import { Card } from "@/components/ui";

import type {
  VerificationApiResponse,
} from "@/features/admin/verifications/types/verification-api.types";

// -----------------------------------------------------------------------------
// sisiMove — Verification Evidence Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display aggregate-level evidence acceptance results.
// - Show which evidence categories have been accepted.
// - Display acceptance timestamps where available.
// - Remain presentational.
//
// Important:
// - This panel does not render submitted evidence images.
// - Submitted evidence and review actions belong to VerificationRequestList.
// - Aggregate evidence acceptance is distinct from request-level approval.
//
// -----------------------------------------------------------------------------

export interface VerificationEvidencePanelProps {
  verification: VerificationApiResponse;
  className?: string;
}

// -----------------------------------------------------------------------------
// Evidence result
// -----------------------------------------------------------------------------

interface EvidenceResult {
  key: string;
  label: string;
  verified: boolean;
  verifiedAt?: string;
}

function formatDate(value?: string): string {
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
// Component
// -----------------------------------------------------------------------------

export function VerificationEvidencePanel({
  verification,
  className,
}: VerificationEvidencePanelProps) {
  const evidence: EvidenceResult[] = [
    {
      key: "profile-photo",
      label: "Profile photo",
      verified: verification.profilePhotoVerified,
      verifiedAt: verification.profilePhotoVerifiedAt,
    },
    {
      key: "government-id",
      label: "Government ID",
      verified: verification.governmentIdVerified,
      verifiedAt: verification.governmentIdVerifiedAt,
    },
    {
      key: "driver-license",
      label: "Driver license",
      verified: verification.driverLicenseVerified,
      verifiedAt: verification.driverLicenseVerifiedAt,
    },
  ];

  const verifiedCount = evidence.filter(
    (item) => item.verified,
  ).length;

  return (
    <Card padding="md" className={className}>
      <section
        aria-labelledby="verification-evidence-panel-title"
        className="space-y-4"
      >
        <div>
          <h2
            id="verification-evidence-panel-title"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Accepted evidence
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Aggregate-level evidence verification results.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {verifiedCount} / {evidence.length}
          </span>

          <span className="text-sm text-[var(--foreground-muted)]">
            evidence categories accepted
          </span>
        </div>

        <div className="space-y-3">
          {evidence.map((item) => (
            <div
              key={item.key}
              className={[
                "flex",
                "flex-wrap",
                "items-center",
                "justify-between",
                "gap-3",
                "rounded-[var(--radius-md)]",
                "border",
                "border-[var(--border-subtle)]",
                "bg-[var(--background-subtle)]",
                "p-3",
              ].join(" ")}
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium text-[var(--foreground)]">
                  {item.label}
                </p>

                <p className="text-xs text-[var(--foreground-muted)]">
                  {item.verifiedAt
                    ? `Accepted: ${formatDate(item.verifiedAt)}`
                    : "No acceptance timestamp"}
                </p>
              </div>

              <span
                className={[
                  "inline-flex",
                  "items-center",
                  "rounded-full",
                  "border",
                  "px-2.5",
                  "py-1",
                  "text-xs",
                  "font-semibold",
                  item.verified
                    ? "border-[var(--success)]/30 bg-[var(--success)]/10 text-[var(--success)]"
                    : "border-[var(--border)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]",
                ].join(" ")}
              >
                {item.verified ? "Accepted" : "Not accepted"}
              </span>
            </div>
          ))}
        </div>
      </section>
    </Card>
  );
}

export default VerificationEvidencePanel;
