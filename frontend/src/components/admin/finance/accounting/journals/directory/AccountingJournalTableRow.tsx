import Link from 'next/link';

import { AccountingJournalStatusBadge } from '../../shared';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import { formatCurrency } from '@/foundation/formatters/currency';
import { formatDate } from '@/foundation';

import type {
  AdminAccountingJournal,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal.model';

interface Props {
  readonly journal: AdminAccountingJournal;
}

export function AccountingJournalTableRow({ journal }: Props) {
  return (
    <tr className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--background-subtle)]">
      <td className="px-4 py-3">
        <Link
          href={ADMIN_ROUTES.FINANCE_ACCOUNTING_JOURNAL(journal.publicId)}
          className="font-medium text-[var(--brand)] hover:underline"
        >
          {journal.publicId}
        </Link>
      </td>

      <td className="px-4 py-3">
        <AccountingJournalStatusBadge status={journal.status} />
      </td>

      <td className="px-4 py-3 text-sm text-[var(--foreground)]">
        {journal.currency}
      </td>

      <td className="px-4 py-3 text-right text-sm tabular-nums">
        {formatCurrency(journal.totalDebit, journal.currency)}
      </td>

      <td className="px-4 py-3 text-right text-sm tabular-nums">
        {formatCurrency(journal.totalCredit, journal.currency)}
      </td>

      <td className="px-4 py-3 text-sm text-[var(--foreground-secondary)]">
        {formatDate(journal.createdAt)}
      </td>
    </tr>
  );
}