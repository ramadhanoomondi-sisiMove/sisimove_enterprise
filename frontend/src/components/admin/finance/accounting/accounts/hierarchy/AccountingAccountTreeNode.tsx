import Link from 'next/link';
import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import {
  AccountingAccountTypeBadge,
  AccountingStatusBadge,
} from '../../shared';

export interface AccountingAccountTreeItem {
  readonly account: AdminAccountingAccount;
  readonly children: readonly AccountingAccountTreeItem[];
}

export interface AccountingAccountTreeNodeProps {
  readonly node: AccountingAccountTreeItem;
  readonly depth?: number;
}

export function AccountingAccountTreeNode({
  node,
  depth = 0,
}: AccountingAccountTreeNodeProps) {
  const { account, children } = node;
  const hasChildren = children.length > 0;

  const accountLink = ADMIN_ROUTES.FINANCE_ACCOUNTING_ACCOUNT(
    account.publicId,
  );

  return (
    <li className="min-w-0">
      <div
        className="flex min-w-0 items-center gap-2 rounded-md px-2 py-3 hover:bg-[var(--background-subtle)]"
        style={{ paddingLeft: `${depth * 20 + 8}px` }}
      >
        {hasChildren ? (
          <details className="min-w-0 flex-1" open={depth === 0}>
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-2">
              <span
                aria-hidden="true"
                className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs text-[var(--foreground-secondary)]"
              >
                ▸
              </span>

              <span className="min-w-0 flex-1">
                <Link
                  href={accountLink}
                  className="font-medium text-[var(--foreground)] hover:text-[var(--brand)] hover:underline"
                  onClick={(event) => event.stopPropagation()}
                >
                  {account.code} — {account.name}
                </Link>
              </span>

              <AccountingAccountTypeBadge type={account.type} />
              <AccountingStatusBadge status={account.status} />
            </summary>

            <ul className="mt-2 space-y-1 border-l border-[var(--border)]">
              {children.map((child) => (
                <AccountingAccountTreeNode
                  key={child.account.publicId}
                  node={child}
                  depth={depth + 1}
                />
              ))}
            </ul>
          </details>
        ) : (
          <>
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center text-xs text-[var(--foreground-muted)]"
            >
              •
            </span>

            <Link
              href={accountLink}
              className="min-w-0 flex-1 truncate font-medium text-[var(--foreground)] hover:text-[var(--brand)] hover:underline"
            >
              {account.code} — {account.name}
            </Link>

            <AccountingAccountTypeBadge type={account.type} />
            <AccountingStatusBadge status={account.status} />
          </>
        )}
      </div>
    </li>
  );
}