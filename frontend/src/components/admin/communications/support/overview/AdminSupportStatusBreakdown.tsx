
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Status Breakdown
 * -----------------------------------------------------------------------------
 *
 * Displays the distribution of Support cases across lifecycle statuses.
 *
 * Responsibilities:
 *
 * - Count cases by their backend-defined status.
 * - Display all supported Support case statuses.
 * - Calculate each status percentage.
 * - Visualize the distribution using progress bars.
 * - Display the total number of cases represented.
 *
 * Design principles:
 *
 * - Presentational component.
 * - Receives case records through props.
 * - No API calls or data fetching.
 * - Uses centralized Support status labels.
 * - Uses backend-defined status values.
 *
 * -------------------------------------------------------------------------- */

import {
  AdminSupportCaseStatus,
} from '@/features/admin/communications/support';

import type {
  AdminSupportCase,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCaseStatusLabel,
} from '@/features/admin/communications/support/utils';

import {
  AdminSupportSectionHeader,
} from '../shared';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportStatusBreakdownProps {
  /**
   * Support cases used to calculate the status distribution.
   */
  cases: AdminSupportCase[];

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Status Configuration
// =============================================================================

interface AdminSupportStatusItem {
  status: AdminSupportCaseStatus;
  barClassName: string;
}

const ADMIN_SUPPORT_STATUS_ITEMS: AdminSupportStatusItem[] = [
  {
    status: AdminSupportCaseStatus.OPEN,
    barClassName: 'bg-[var(--brand)]',
  },
  {
    status: AdminSupportCaseStatus.IN_PROGRESS,
    barClassName: 'bg-[var(--info)]',
  },
  {
    status: AdminSupportCaseStatus.WAITING_FOR_MEMBER,
    barClassName: 'bg-[var(--warning)]',
  },
  {
    status: AdminSupportCaseStatus.WAITING_FOR_INTERNAL_ACTION,
    barClassName: 'bg-[var(--warning)]',
  },
  {
    status: AdminSupportCaseStatus.RESOLVED,
    barClassName: 'bg-[var(--success)]',
  },
  {
    status: AdminSupportCaseStatus.CLOSED,
    barClassName: 'bg-[var(--foreground-muted)]',
  },
  {
    status: AdminSupportCaseStatus.CANCELLED,
    barClassName: 'bg-[var(--danger)]',
  },
];

// =============================================================================
// Component
// =============================================================================

export function AdminSupportStatusBreakdown({
  cases,
  className,
}: AdminSupportStatusBreakdownProps) {
  // ---------------------------------------------------------------------------
  // Calculate Status Distribution
  // ---------------------------------------------------------------------------

  const totalCases = cases.length;

  const statusBreakdown = ADMIN_SUPPORT_STATUS_ITEMS.map(
    ({ status, barClassName }) => {
      const count = cases.filter(
        (supportCase) => supportCase.status === status,
      ).length;

      const percentage =
        totalCases > 0
          ? (count / totalCases) * 100
          : 0;

      return {
        status,
        label: getAdminSupportCaseStatusLabel(status),
        count,
        percentage,
        barClassName,
      };
    },
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Support cases by status"
      className={[
        'rounded-[var(--radius-lg)]',
        'border',
        'border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Section Heading                                                    */}
      {/* ------------------------------------------------------------------ */}

      <AdminSupportSectionHeader
        title="Cases by Status"
        description="Distribution of support cases across their current lifecycle stages."
      />

      {/* ------------------------------------------------------------------ */}
      {/* Total Cases                                                        */}
      {/* ------------------------------------------------------------------ */}

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm text-[var(--foreground-muted)]">
          Total cases
        </span>

        <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
          {totalCases.toLocaleString('en-KE')}
        </span>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Status Rows                                                        */}
      {/* ------------------------------------------------------------------ */}

      <div className="mt-5 space-y-5">
        {statusBreakdown.map((item) => (
          <div
            key={item.status}
            className="space-y-2"
          >
            {/* Status Label and Count */}

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-[var(--foreground)]">
                {item.label}
              </span>

              <div className="flex shrink-0 items-center gap-2">
                <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
                  {item.count.toLocaleString('en-KE')}
                </span>

                <span className="min-w-12 text-right text-xs tabular-nums text-[var(--foreground-muted)]">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            {/* Distribution Bar */}

            <div
              className="h-2 w-full overflow-hidden rounded-full bg-[var(--background-muted)]"
              role="progressbar"
              aria-label={`${item.label} cases`}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Number(item.percentage.toFixed(1))}
            >
              <div
                className={[
                  'h-full',
                  'rounded-full',
                  'transition-[width]',
                  'duration-300',
                  item.barClassName,
                ].join(' ')}
                style={{
                  width: `${item.percentage}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportStatusBreakdown;
