import { Button } from '@/components/ui';
import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import Link from 'next/link';
import {
  AccountingAccountTypeBadge,
  AccountingStatusBadge,
} from '../../shared';
import { AccountingAccountIdentityPanel } from './AccountingAccountIdentityPanel';
import { AccountingAccountClassificationPanel } from './AccountingAccountClassificationPanel';
import { AccountingAccountHierarchyPanel } from './AccountingAccountHierarchyPanel';
import {
  AccountingAccountLifecyclePanel,
  type AccountingAccountLifecycleAction,
} from './AccountingAccountLifecyclePanel';
import { AccountingAccountPostingCapabilityPanel } from './AccountingAccountPostingCapabilityPanel';
import { AccountingAccountAuditInformation } from './AccountingAccountAuditInformation';

interface Props {
  readonly account: AdminAccountingAccount;
  readonly onUpdate: () => void;
  readonly onLifecycleAction: (
    action: AccountingAccountLifecycleAction,
  ) => void;
  readonly actionsDisabled?: boolean;
}

export function AccountingAccountDetailsLayout({
  account,
  onUpdate,
  onLifecycleAction,
  actionsDisabled = false,
}: Props) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <Link
            href={ADMIN_ROUTES.FINANCE_ACCOUNTING_ACCOUNTS}
            className="text-sm font-medium text-[var(--brand)] hover:underline"
          >
            ← Back to accounts
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold text-[var(--foreground)]">
              {account.name}
            </h1>
            <AccountingAccountTypeBadge type={account.type} />
            <AccountingStatusBadge status={account.status} />
          </div>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Account code: {account.code}
          </p>
        </div>

        {account.canBeModified && (
          <Button
            variant="outline"
            size="md"
            onClick={onUpdate}
            disabled={actionsDisabled}
          >
            Edit account
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <AccountingAccountIdentityPanel account={account} />
        <AccountingAccountClassificationPanel account={account} />
        <AccountingAccountHierarchyPanel account={account} />
        <AccountingAccountPostingCapabilityPanel account={account} />
        <div className="xl:col-span-2">
          <AccountingAccountLifecyclePanel
            account={account}
            onAction={onLifecycleAction}
            disabled={actionsDisabled}
          />
        </div>
        <div className="xl:col-span-2">
          <AccountingAccountAuditInformation account={account} />
        </div>
      </div>
    </div>
  );
}