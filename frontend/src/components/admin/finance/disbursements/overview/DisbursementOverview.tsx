
'use client';

import { useMemo } from 'react';
import {
  Activity,
  CheckCircle2,
  Layers3,
  WalletCards,
} from 'lucide-react';

import type { AdminDisbursementQuery } from '@/features/admin/finance/disbursements/models';
import { useAdminDisbursements } from '@/features/admin/finance/disbursements/hooks';

import {
  DisbursementEmptyState,
  DisbursementErrorState,
  DisbursementLoadingState,
} from '../shared';

import { DisbursementSectionHeader } from '../layout';

import { DisbursementMetricGrid } from './DisbursementMetricGrid';
import { DisbursementStatusDistribution } from './DisbursementStatusDistribution';
import { DisbursementAmountSummary } from './DisbursementAmountSummary';
import { DisbursementRecentActivity } from './DisbursementRecentActivity';

import { cn } from '@/foundation/utils/cn';

export interface DisbursementOverviewProps {
  query: AdminDisbursementQuery;
  className?: string;
}

export function DisbursementOverview({
  query,
  className,
}: DisbursementOverviewProps) {
  const {
    disbursements,
    totalItems,
    isLoading,
    isError,
    refetch,
  } = useAdminDisbursements(query);

  const loadedMetrics = useMemo(() => {
    const completed = disbursements.filter(
      (item) => item.status === 'COMPLETED',
    ).length;

    return {
      loaded: disbursements.length,
      completed,
    };
  }, [disbursements]);

  const metrics = [
    {
      id: 'total',
      label: 'Total disbursements',
      value: totalItems.toLocaleString(),
      description: 'Matching the collection query',
      icon: <Layers3 aria-hidden="true" className="h-5 w-5" />,
    },
    {
      id: 'loaded',
      label: 'Loaded records',
      value: loadedMetrics.loaded.toLocaleString(),
      description: 'Records returned by this query',
      icon: <Activity aria-hidden="true" className="h-5 w-5" />,
    },
    {
      id: 'completed',
      label: 'Completed in loaded records',
      value: loadedMetrics.completed.toLocaleString(),
      description: 'Completed disbursements in this result',
      icon: <CheckCircle2 aria-hidden="true" className="h-5 w-5" />,
    },
    {
      id: 'loaded-value',
      label: 'Loaded disbursement value',
      value: 'By currency',
      description: 'See the amount summary below',
      icon: <WalletCards aria-hidden="true" className="h-5 w-5" />,
    },
  ];

  if (isLoading) {
    return <DisbursementLoadingState />;
  }

  if (isError) {
    return (
      <DisbursementErrorState
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  if (disbursements.length === 0) {
    return <DisbursementEmptyState hasFilters={false} />;
  }

  return (
    <section className={cn('space-y-6', className)}>
      <DisbursementSectionHeader
        title="Disbursement overview"
        description="A summary of the disbursement records returned by the current collection query."
      />

      <DisbursementMetricGrid metrics={metrics} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DisbursementStatusDistribution
          disbursements={disbursements}
        />

        <DisbursementAmountSummary
          disbursements={disbursements}
        />
      </div>

      <DisbursementRecentActivity
        disbursements={disbursements}
      />
    </section>
  );
}

export default DisbursementOverview;
