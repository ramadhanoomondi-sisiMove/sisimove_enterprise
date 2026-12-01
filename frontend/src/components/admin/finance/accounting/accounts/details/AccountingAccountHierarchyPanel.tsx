import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';

interface Props {
  readonly account: AdminAccountingAccount;
}

export function AccountingAccountHierarchyPanel({ account }: Props) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Account hierarchy
      </h3>

      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Hierarchy position
          </span>
          <span className="text-sm font-medium text-[var(--foreground)]">
            {account.isRootAccount ? 'Root account' : 'Child account'}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Parent relationship
          </span>
          <span className="text-sm font-medium text-[var(--foreground)]">
            {account.hasParentAccount
              ? 'Parent account exists'
              : 'No parent account'}
          </span>
        </div>

        <p className="border-t border-[var(--border)] pt-3 text-xs text-[var(--foreground-secondary)]">
          The current account response provides hierarchy indicators but does
          not include the parent account identity or child account collection.
          Detailed relationships belong in the Chart of Accounts view.
        </p>
      </div>
    </section>
  );
}