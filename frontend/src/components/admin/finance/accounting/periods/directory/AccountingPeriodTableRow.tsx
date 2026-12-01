import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';
import { formatDate } from '@/foundation';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';
import { AccountingPeriodStatusBadge } from '../../shared';

export interface AccountingPeriodTableRowProps {
  readonly period: AdminAccountingPeriod;
}

export function AccountingPeriodTableRow({
  period,
}: AccountingPeriodTableRowProps) {
  return (
    <tr className="border-b last:border-b-0 hover:bg-muted/30">
      <td className="px-4 py-3">
        <Link
          href={ADMIN_ROUTES.FINANCE_ACCOUNTING_PERIOD(period.publicId)}
          className="font-medium text-primary hover:underline"
        >
          {period.name}
        </Link>
        <p className="mt-1 text-xs text-muted-foreground">
          {period.publicId}
        </p>
      </td>

      <td className="px-4 py-3 text-sm">
        {formatDate(period.startsAt)}
      </td>

      <td className="px-4 py-3 text-sm">
        {formatDate(period.endsAt)}
      </td>

<td className="px-4 py-3">
  <AccountingPeriodStatusBadge status={period.status} />
</td>
    </tr>
  );
}