'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Accounting Overview
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the existing Accounting resource queries.
// - Coordinate loading, error and refresh states.
// - Pass returned records to presentation components.
//
// Architecture:
// - No separate overview endpoint is assumed.
// - No financial balances or statements are calculated here.
// - Backend-provided capabilities and statuses remain authoritative.
// - Counts describe the records returned by the current resource queries.
// -----------------------------------------------------------------------------

import { Button } from '@/components/ui';

import { useAdminAccountingOverview } from '@/features/admin/finance/accounting/hooks/useAdminAccountingOverview';

import { AccountingLoadingState } from '../shared/AccountingLoadingState';

import { AccountingMetricGrid } from './AccountingMetricGrid';
import { AccountingMetricCard } from './AccountingMetricCard';
import { AccountingFinancialPosition } from './AccountingFinancialPosition';
import { AccountingJournalActivity } from './AccountingJournalActivity';
import { AccountingPeriodSummary } from './AccountingPeriodSummary';
import { AccountingPostingSummary } from './AccountingPostingSummary';
import { AccountingAccountSummary } from './AccountingAccountSummary';
import { AccountingRecentJournals } from './AccountingRecentJournals';
import { AccountingControlAlerts } from './AccountingControlAlerts';

export interface AccountingOverviewProps {
  readonly className?: string;
}

export function AccountingOverview({
  className = '',
}: AccountingOverviewProps) {
  const overview = useAdminAccountingOverview();

  const handleRefresh = async () => {
    await overview.refetchAll();
  };

  if (overview.isLoading) {
    return (
      <div className={className}>
        <AccountingLoadingState rows={5} />
      </div>
    );
  }

  if (overview.isError) {
    return (
      <section
        className={[
          'rounded-xl border border-[var(--danger)] bg-[var(--danger-soft)] p-5',
          className,
        ].join(' ')}
        role="alert"
      >
        <h2 className="font-semibold text-[var(--foreground)]">
          Accounting overview could not be loaded
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          One or more Accounting resource queries failed. Refresh to try again.
        </p>

        <div className="mt-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleRefresh}
          >
            Retry
          </Button>
        </div>
      </section>
    );
  }

  const { accounts, journals, periods, counts } = overview;

  return (
    <div className={['space-y-6', className].join(' ')}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Accounting overview
          </h1>
          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Snapshot of records returned by the Accounting resource queries
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          loading={overview.isFetching}
          onClick={handleRefresh}
        >
          Refresh
        </Button>
      </div>

      <AccountingMetricGrid columns={3}>
        <AccountingMetricCard
          label="Accounts returned"
          value={counts.accounts}
          description="Current account query result"
        />

        <AccountingMetricCard
          label="Journals returned"
          value={counts.journals}
          description="Current journal query result"
        />

        <AccountingMetricCard
          label="Periods returned"
          value={counts.periods}
          description="Current period query result"
        />
      </AccountingMetricGrid>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AccountingAccountSummary accounts={accounts} />
        <AccountingJournalActivity journals={journals} />
        <AccountingPeriodSummary periods={periods} />
        <AccountingPostingSummary journals={journals} />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <AccountingFinancialPosition />
        <AccountingRecentJournals journals={journals} />
      </div>

      <AccountingControlAlerts
        accounts={accounts}
        journals={journals}
        periods={periods}
      />
    </div>
  );
}