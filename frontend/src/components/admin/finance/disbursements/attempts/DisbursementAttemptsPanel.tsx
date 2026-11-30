'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Disbursement Attempts Panel
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display execution attempts belonging to a disbursement.
// - Provide an empty state when no attempts exist.
// - Delegate attempt presentation to the attempts table.
//
// Architecture:
// - Receives attempts from the already loaded disbursement aggregate.
// - Does not fetch or mutate attempt data.
// - Attempts are execution records, not independent disbursements.
// -----------------------------------------------------------------------------

import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

import { DisbursementAttemptTable } from './DisbursementAttemptTable';

export interface DisbursementAttemptsPanelProps {
  readonly attempts: readonly AdminDisbursementAttempt[];
  readonly className?: string;
}

export function DisbursementAttemptsPanel({
  attempts,
  className,
}: DisbursementAttemptsPanelProps) {
  return (
    <section
      className={[
        'space-y-4 rounded-xl border border-[var(--border)] bg-[var(--background)] p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Execution attempts
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Provider execution records associated with this disbursement.
          </p>
        </div>

        <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {attempts.length} {attempts.length === 1 ? 'attempt' : 'attempts'}
        </span>
      </div>

      {attempts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center">
          <p className="text-sm font-medium text-[var(--foreground)]">
            No execution attempts
          </p>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            No provider execution attempts have been recorded for this disbursement.
          </p>
        </div>
      ) : (
        <DisbursementAttemptTable attempts={attempts} />
      )}
    </section>
  );
}