import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { AccountingDate } from '../../shared';
import { AccountingPublicId } from '../../shared';

interface Props {
  readonly account: AdminAccountingAccount;
}

export function AccountingAccountAuditInformation({ account }: Props) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Audit information
      </h3>

      <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Created
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            <AccountingDate value={account.createdAt} />
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Last updated
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            <AccountingDate value={account.updatedAt} />
          </dd>
        </div>

        <div className="sm:col-span-2">
          <dt className="text-xs text-[var(--foreground-secondary)]">
            Account public ID
          </dt>
          <dd className="mt-1">
        <AccountingPublicId publicId={account.publicId} />          </dd>
        </div>
      </dl>
    </section>
  );
}