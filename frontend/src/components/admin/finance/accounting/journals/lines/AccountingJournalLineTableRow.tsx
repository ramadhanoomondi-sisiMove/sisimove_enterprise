import { Badge } from '@/components/ui';

import { formatCurrency } from '@/foundation/formatters/currency';

import { AccountingPublicId } from '../../shared';

import type {
  AdminAccountingJournalLine,
} from '@/features/admin/finance/accounting/models/admin-accounting-journal-line.model';

interface Props {
  readonly line: AdminAccountingJournalLine;
}

export function AccountingJournalLineTableRow({ line }: Props) {
  return (
    <tr className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--background-subtle)]">
      <td className="px-4 py-3">
        <AccountingPublicId publicId={line.publicId} />
      </td>

      <td className="px-4 py-3">
        <Badge variant={line.isDebit ? 'brand' : 'success'}>
          {line.type}
        </Badge>
      </td>

      <td className="px-4 py-3">
        <AccountingPublicId publicId={line.accountId} />
        <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
          Internal account ID
        </p>
      </td>

      <td className="px-4 py-3 text-right">
        <span className="text-sm font-medium tabular-nums text-[var(--foreground)]">
          {formatCurrency(line.amount, line.currency)}
        </span>
      </td>

      <td className="px-4 py-3">
        {line.hasDescription && line.description ? (
          <span className="text-sm text-[var(--foreground)]">
            {line.description}
          </span>
        ) : (
          <span className="text-sm text-[var(--foreground-secondary)]">
            —
          </span>
        )}
      </td>
    </tr>
  );
}