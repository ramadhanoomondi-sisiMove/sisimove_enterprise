import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

import { DisbursementAttemptTableRow } from './DisbursementAttemptTableRow';

export interface DisbursementAttemptTableProps {
  readonly attempts: readonly AdminDisbursementAttempt[];
}

export function DisbursementAttemptTable({
  attempts,
}: DisbursementAttemptTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-[var(--border)]">
      <table className="w-full min-w-[760px] divide-y divide-[var(--border)] text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Attempt
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Provider
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Amount
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Status
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Started
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
              Updated
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)]">
          {attempts.map((attempt, index) => (
            <DisbursementAttemptTableRow
              key={attempt.publicId}
              attempt={attempt}
              sequence={index + 1}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}