
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Priority Breakdown
 * -----------------------------------------------------------------------------
 *
 * Displays the distribution of Support cases across priority levels.
 *
 * Responsibilities:
 *
 * - Count cases by their backend-defined priority.
 * - Display all supported priority levels.
 * - Calculate the percentage represented by each priority.
 * - Visualize priority distribution using progress bars.
 * - Display the total number of cases represented.
 *
 * Design principles:
 *
 * - Presentational component.
 * - Receives case records through props.
 * - No API calls or data fetching.
 * - Uses centralized Support priority labels.
 * - Uses backend-defined priority values.
 *
 * -------------------------------------------------------------------------- */

import {
  AdminSupportCasePriority,
} from '@/features/admin/communications/support';

import type {
  AdminSupportCase,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCasePriorityLabel,
} from '@/features/admin/communications/support/utils';

import {
  AdminSupportSectionHeader,
} from '../shared';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportPriorityBreakdownProps {
  /**
   * Support cases used to calculate the priority distribution.
   */
  cases: AdminSupportCase[];

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Priority Configuration
// =============================================================================

interface AdminSupportPriorityItem {
  priority: AdminSupportCasePriority;
  barClassName: string;
}

const ADMIN_SUPPORT_PRIORITY_ITEMS: AdminSupportPriorityItem[] = [
  {
    priority: AdminSupportCasePriority.URGENT,
    barClassName: 'bg-[var(--danger)]',
  },
  {
    priority: AdminSupportCasePriority.HIGH,
    barClassName: 'bg-[var(--warning)]',
  },
  {
    priority: AdminSupportCasePriority.NORMAL,
    barClassName: 'bg-[var(--brand)]',
  },
  {
    priority: AdminSupportCasePriority.LOW,
    barClassName: 'bg-[var(--foreground-muted)]',
  },
];

// =============================================================================
// Component
// =============================================================================

export function AdminSupportPriorityBreakdown({
  cases,
  className,
}: AdminSupportPriorityBreakdownProps) {
  // ---------------------------------------------------------------------------
  // Calculate Priority Distribution
  // ---------------------------------------------------------------------------

  const totalCases = cases.length;

  const priorityBreakdown = ADMIN_SUPPORT_PRIORITY_ITEMS.map(
    ({ priority, barClassName }) => {
      const count = cases.filter(
        (supportCase) => supportCase.priority === priority,
      ).length;

      const percentage =
        totalCases > 0
          ? (count / totalCases) * 100
          : 0;

      return {
        priority,
        label: getAdminSupportCasePriorityLabel(priority),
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
      aria-label="Support cases by priority"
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
        title="Cases by Priority"
        description="Distribution of support cases according to their assigned priority."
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
      {/* Priority Rows                                                      */}
      {/* ------------------------------------------------------------------ */}

      <div className="mt-5 space-y-5">
        {priorityBreakdown.map((item) => (
          <div
            key={item.priority}
            className="space-y-2"
          >
            {/* Priority Label and Count */}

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

            {/* Priority Distribution Bar */}

            <div
              className="h-2 w-full overflow-hidden rounded-full bg-[var(--background-muted)]"
              role="progressbar"
              aria-label={`${item.label} priority cases`}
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

export default AdminSupportPriorityBreakdown;
