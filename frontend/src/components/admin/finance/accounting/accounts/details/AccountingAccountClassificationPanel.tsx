import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import {
  AccountingAccountTypeBadge,
  AccountingStatusBadge,
} from '../../shared';

interface Props {
  readonly account: AdminAccountingAccount;
}

export function AccountingAccountClassificationPanel({ account }: Props) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Classification
      </h3>

      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Account type
          </dt>
          <dd className="mt-2">
            <AccountingAccountTypeBadge type={account.type} />
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Account status
          </dt>
          <dd className="mt-2">
            <AccountingStatusBadge status={account.status} />
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Root account
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {account.isRootAccount ? 'Yes' : 'No'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Has parent account
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {account.hasParentAccount ? 'Yes' : 'No'}
          </dd>
        </div>
      </dl>
    </section>
  );
}