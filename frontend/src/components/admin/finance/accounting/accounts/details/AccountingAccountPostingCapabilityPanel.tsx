import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';

interface Props {
  readonly account: AdminAccountingAccount;
}

function CapabilityValue({ allowed }: { readonly allowed: boolean }) {
  return (
    <span
      className={
        allowed
          ? 'font-medium text-[var(--success)]'
          : 'font-medium text-[var(--foreground-secondary)]'
      }
    >
      {allowed ? 'Allowed' : 'Not allowed'}
    </span>
  );
}

export function AccountingAccountPostingCapabilityPanel({
  account,
}: Props) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Posting capabilities
      </h3>

      <div className="mt-4 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can receive postings
          </span>
          <CapabilityValue allowed={account.canReceivePostings} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can be modified
          </span>
          <CapabilityValue allowed={account.canBeModified} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can be activated
          </span>
          <CapabilityValue allowed={account.canBeActivated} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can be inactivated
          </span>
          <CapabilityValue allowed={account.canBeInactivated} />
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Can be closed
          </span>
          <CapabilityValue allowed={account.canBeClosed} />
        </div>
      </div>
    </section>
  );
}