import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import type { AdminAccountingPeriod } from '@/features/admin/finance/accounting/models';

import { AccountingPeriodAuditInformation } from './AccountingPeriodAuditInformation';
import { AccountingPeriodBoundaryPanel } from './AccountingPeriodBoundaryPanel';
import { AccountingPeriodClosingInformation } from './AccountingPeriodClosingInformation';
import { AccountingPeriodIdentityPanel } from './AccountingPeriodIdentityPanel';
import { AccountingPeriodJournalSummary } from './AccountingPeriodJournalSummary';
import { AccountingPeriodLifecyclePanel } from './AccountingPeriodLifecyclePanel';

export interface AccountingPeriodDetailsLayoutProps {
  readonly period: AdminAccountingPeriod;
  readonly journalCount?: number;
  readonly onClose: () => void;
  readonly actionsDisabled?: boolean;
}

export function AccountingPeriodDetailsLayout({
  period,
  journalCount,
  onClose,
  actionsDisabled = false,
}: AccountingPeriodDetailsLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Link
          href={ADMIN_ROUTES.FINANCE_ACCOUNTING_PERIODS}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← Accounting periods
        </Link>

        <div>
          <h2 className="text-2xl font-semibold">{period.name}</h2>
          <p className="text-sm text-muted-foreground">
            Accounting period details and lifecycle information
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AccountingPeriodIdentityPanel period={period} />

        <AccountingPeriodBoundaryPanel period={period} />

        <AccountingPeriodLifecyclePanel
          period={period}
          onClose={onClose}
          actionsDisabled={actionsDisabled}
        />

        {journalCount !== undefined && (
          <AccountingPeriodJournalSummary
            journalCount={journalCount}
          />
        )}
      </div>

      <AccountingPeriodClosingInformation period={period} />

      <AccountingPeriodAuditInformation period={period} />
    </div>
  );
}