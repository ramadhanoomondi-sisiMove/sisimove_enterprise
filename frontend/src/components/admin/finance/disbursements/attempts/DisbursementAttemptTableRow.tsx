import type {
  AdminDisbursementAttempt,
} from '@/features/admin/finance/disbursements/models';

export interface DisbursementAttemptTableRowProps {
  readonly attempt: AdminDisbursementAttempt;
  readonly sequence: number;
}

function formatDate(value?: string): string {
  if (!value) {
    return '—';
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleString();
}

function formatAmount(amount: number, currency: string): string {
  return `${currency} ${new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

export function DisbursementAttemptTableRow({
  attempt,
  sequence,
}: DisbursementAttemptTableRowProps) {
  return (
    <tr className="bg-[var(--background)] transition-colors hover:bg-[var(--background-subtle)]">
      <td className="px-4 py-3">
        <div className="space-y-1">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Attempt {sequence}
          </p>

          <p className="max-w-48 truncate font-mono text-xs text-[var(--foreground-muted)]">
            {attempt.publicId}
          </p>
        </div>
      </td>

      <td className="px-4 py-3 text-sm text-[var(--foreground)]">
        {attempt.provider}
      </td>

      <td className="px-4 py-3 text-sm font-medium tabular-nums text-[var(--foreground)]">
        {formatAmount(attempt.amount, attempt.currency)}
      </td>

      <td className="px-4 py-3">
        <span className="inline-flex rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {attempt.status}
        </span>
      </td>

      <td className="px-4 py-3 text-sm text-[var(--foreground-secondary)]">
        {formatDate(attempt.startedAt)}
      </td>

      <td className="px-4 py-3 text-sm text-[var(--foreground-secondary)]">
        {formatDate(attempt.updatedAt)}
      </td>
    </tr>
  );
}