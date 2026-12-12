
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Overview Stats
 * -----------------------------------------------------------------------------
 *
 * Displays key operational statistics for the Support Control Center.
 *
 * Responsibilities:
 *
 * - Display the total number of support cases.
 * - Display open case counts.
 * - Display cases currently being handled.
 * - Display cases waiting for action.
 * - Display resolved case counts.
 *
 * Design principles:
 *
 * - Presentational component.
 * - Receives case records through props.
 * - Does not fetch data.
 * - Derives statistics from the supplied case collection.
 * - Uses backend-defined Support case statuses.
 *
 * -------------------------------------------------------------------------- */

import {
  Activity,
  CheckCircle2,
  Clock3,
  Inbox,
  LifeBuoy,
} from 'lucide-react';

import type { AdminSupportCase } from '@/features/admin/communications/support';

import {
  AdminSupportCaseStatus,
} from '@/features/admin/communications/support';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportOverviewStatsProps {
  /**
   * Support cases used to calculate the overview statistics.
   */
  cases: AdminSupportCase[];

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Metric Types
// =============================================================================

interface AdminSupportMetric {
  id: string;
  label: string;
  value: number;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconClassName: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportOverviewStats({
  cases,
  className,
}: AdminSupportOverviewStatsProps) {
  // ---------------------------------------------------------------------------
  // Calculate Statistics
  // ---------------------------------------------------------------------------

  const totalCases = cases.length;

  const openCases = cases.filter(
    (supportCase) =>
      supportCase.status === AdminSupportCaseStatus.OPEN,
  ).length;

  const inProgressCases = cases.filter(
    (supportCase) =>
      supportCase.status === AdminSupportCaseStatus.IN_PROGRESS,
  ).length;

  const waitingCases = cases.filter(
    (supportCase) =>
      supportCase.status === AdminSupportCaseStatus.WAITING_FOR_MEMBER ||
      supportCase.status === AdminSupportCaseStatus.WAITING_FOR_INTERNAL_ACTION,
  ).length;

  const resolvedCases = cases.filter(
    (supportCase) =>
      supportCase.status === AdminSupportCaseStatus.RESOLVED,
  ).length;

  // ---------------------------------------------------------------------------
  // Metric Definitions
  // ---------------------------------------------------------------------------

  const metrics: AdminSupportMetric[] = [
    {
      id: 'total',
      label: 'Total Cases',
      value: totalCases,
      description: 'All support cases',
      icon: LifeBuoy,
      iconClassName: 'bg-[var(--brand-soft)] text-[var(--brand)]',
    },
    {
      id: 'open',
      label: 'Open Cases',
      value: openCases,
      description: 'Awaiting support',
      icon: Inbox,
      iconClassName: 'bg-[var(--info-soft)] text-[var(--info)]',
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      value: inProgressCases,
      description: 'Currently being handled',
      icon: Activity,
      iconClassName: 'bg-[var(--warning-soft)] text-[var(--warning)]',
    },
    {
      id: 'waiting',
      label: 'Waiting for Action',
      value: waitingCases,
      description: 'Awaiting member or internal action',
      icon: Clock3,
      iconClassName: 'bg-[var(--warning-soft)] text-[var(--warning)]',
    },
    {
      id: 'resolved',
      label: 'Resolved Cases',
      value: resolvedCases,
      description: 'Successfully resolved',
      icon: CheckCircle2,
      iconClassName: 'bg-[var(--success-soft)] text-[var(--success)]',
    },
  ];

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Support overview statistics"
      className={className}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.id}
              className={[
                'rounded-[var(--radius-lg)]',
                'border',
                'border-[var(--border)]',
                'bg-[var(--surface)]',
                'p-4',
                'shadow-sm',
              ].join(' ')}
            >
              {/* Metric Heading */}

              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[var(--foreground-muted)]">
                  {metric.label}
                </span>

                <div
                  className={[
                    'flex',
                    'h-9',
                    'w-9',
                    'shrink-0',
                    'items-center',
                    'justify-center',
                    'rounded-[var(--radius-md)]',
                    metric.iconClassName,
                  ].join(' ')}
                >
                  <Icon
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Metric Value */}

              <p className="mt-4 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                {metric.value.toLocaleString('en-KE')}
              </p>

              {/* Metric Description */}

              <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                {metric.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportOverviewStats;
