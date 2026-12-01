import Link from 'next/link';
import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import type { AdminAccountingAccount } from '@/features/admin/finance/accounting/models/admin-accounting-account.model';
import {
  AccountingAccountTypeBadge,
  AccountingStatusBadge,
} from '../../shared';

export interface AccountingAccountTableRowProps {
  readonly account: AdminAccountingAccount;
}

export function AccountingAccountTableRow({
  account,
}: AccountingAccountTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-[var(--background-subtle)]">
      <td className="px-4 py-3">
        <Link
          href={ADMIN_ROUTES.FINANCE_ACCOUNTING_ACCOUNT(account.publicId)}
          className="font-medium text-[var(--brand)] hover:underline"
        >
          {account.code}
        </Link>
      </td>

      <td className="px-4 py-3">
        <Link
          href={ADMIN_ROUTES.FINANCE_ACCOUNTING_ACCOUNT(account.publicId)}
          className="font-medium text-[var(--foreground)] hover:text-[var(--brand)]"
        >
          {account.name}
        </Link>
        {account.isRootAccount && (
          <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
            Root account
          </p>
        )}
      </td>

      <td className="px-4 py-3">
        <AccountingAccountTypeBadge type={account.type} />
      </td>

      <td className="px-4 py-3">
        <AccountingStatusBadge status={account.status} />
      </td>

      <td className="px-4 py-3 text-right">
        <Link
          href={ADMIN_ROUTES.FINANCE_ACCOUNTING_ACCOUNT(account.publicId)}
          className="text-sm font-medium text-[var(--brand)] hover:underline"
        >
          View
        </Link>
      </td>
    </tr>
  );
}