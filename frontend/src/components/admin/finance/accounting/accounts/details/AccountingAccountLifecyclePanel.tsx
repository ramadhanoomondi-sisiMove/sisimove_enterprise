import { Button } from '@/components/ui';
import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { AccountingStatusBadge } from '../../shared';

export type AccountingAccountLifecycleAction =
  | 'activate'
  | 'inactivate'
  | 'close';

interface Props {
  readonly account: AdminAccountingAccount;
  readonly onAction: (action: AccountingAccountLifecycleAction) => void;
  readonly disabled?: boolean;
}

export function AccountingAccountLifecyclePanel({
  account,
  onAction,
  disabled = false,
}: Props) {
  return (
    <section className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Lifecycle management
        </h3>
        <AccountingStatusBadge status={account.status} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Active
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {account.isActive ? 'Yes' : 'No'}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Inactive
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {account.isInactive ? 'Yes' : 'No'}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Closed
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {account.isClosed ? 'Yes' : 'No'}
          </p>
        </div>

        <div>
          <p className="text-xs text-[var(--foreground-secondary)]">
            Usable
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {account.isUsable ? 'Yes' : 'No'}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border)] pt-4">
        {account.canBeActivated && (
          <Button
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => onAction('activate')}
          >
            Activate
          </Button>
        )}

        {account.canBeInactivated && (
          <Button
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onAction('inactivate')}
          >
            Inactivate
          </Button>
        )}

        {account.canBeClosed && (
          <Button
            variant="danger"
            size="sm"
            disabled={disabled}
            onClick={() => onAction('close')}
          >
            Close account
          </Button>
        )}

        {!account.canBeActivated &&
          !account.canBeInactivated &&
          !account.canBeClosed && (
            <p className="text-sm text-[var(--foreground-secondary)]">
              No lifecycle operations are currently available.
            </p>
          )}
      </div>
    </section>
  );
}