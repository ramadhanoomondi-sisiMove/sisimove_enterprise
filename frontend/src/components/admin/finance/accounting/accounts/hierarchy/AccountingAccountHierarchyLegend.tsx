import {
  AccountingAccountTypeBadge,
  AccountingStatusBadge,
} from '../../shared';
import type { AdminAccountingAccountType } from '@/features/admin/finance/accounting/models/admin-accounting-account.enums';
import type { AdminAccountingAccountStatus } from '@/features/admin/finance/accounting/models/admin-accounting-account.enums';

interface Props {
  readonly accountTypes?: readonly AdminAccountingAccountType[];
  readonly statuses?: readonly AdminAccountingAccountStatus[];
}

const DEFAULT_ACCOUNT_TYPES: readonly AdminAccountingAccountType[] = [
  'ASSET',
  'LIABILITY',
  'EQUITY',
  'REVENUE',
  'EXPENSE',
];

const DEFAULT_STATUSES: readonly AdminAccountingAccountStatus[] = [
  'ACTIVE',
  'INACTIVE',
  'CLOSED',
];

export function AccountingAccountHierarchyLegend({
  accountTypes = DEFAULT_ACCOUNT_TYPES,
  statuses = DEFAULT_STATUSES,
}: Props) {
  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
          Account types
        </p>
        <div className="flex flex-wrap gap-2">
          {accountTypes.map((type) => (
            <AccountingAccountTypeBadge key={type} type={type} />
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
          Account statuses
        </p>
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => (
            <AccountingStatusBadge key={status} status={status} />
          ))}
        </div>
      </div>
    </div>
  );
}