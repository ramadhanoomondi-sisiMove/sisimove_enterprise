import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { AccountingEmptyState } from '../../shared';
import { AccountingAccountTableRow } from './AccountingAccountTableRow';

export interface AccountingAccountTableProps {
  readonly accounts: readonly AdminAccountingAccount[];
}

export function AccountingAccountTable({
  accounts,
}: AccountingAccountTableProps) {
  if (accounts.length === 0) {
    return (
      <AccountingEmptyState
        title="No accounts found"
        description="No accounting accounts match the current search and filters."
      />
    );
  }

  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]">
      <table className="w-full min-w-[680px] divide-y divide-[var(--border)] text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
            >
              Account code
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
            >
              Account name
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
            >
              Type
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
            >
              Status
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
            >
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border)] bg-[var(--surface)]">
          {accounts.map((account) => (
            <AccountingAccountTableRow
              key={account.publicId}
              account={account}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}