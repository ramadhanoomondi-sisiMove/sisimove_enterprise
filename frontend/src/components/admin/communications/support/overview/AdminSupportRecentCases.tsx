
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Recent Cases
 * -----------------------------------------------------------------------------
 *
 * Displays recently opened cases in the Support Control Center.
 *
 * Responsibilities:
 *
 * - Display the most recently opened Support cases.
 * - Sort cases by their opening date.
 * - Display case subjects and public identifiers.
 * - Display case status and priority.
 * - Display case opening dates.
 * - Optionally allow navigation to a case.
 * - Display an empty state when no cases are available.
 *
 * Design principles:
 *
 * - Presentational component.
 * - Receives case records through props.
 * - No API calls or data fetching.
 * - Uses centralized Support labels and date formatters.
 * - Does not duplicate Support business logic.
 *
 * -------------------------------------------------------------------------- */

import {
  CalendarDays,
  ChevronRight,
  LifeBuoy,
} from 'lucide-react';

import type {
  AdminSupportCase,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCasePriorityLabel,
  getAdminSupportCaseStatusLabel,
} from '@/features/admin/communications/support/utils';

import {
  formatAdminSupportDate,
} from '@/features/admin/communications/support/utils';

import {
  AdminSupportEmptyState,
  AdminSupportSectionHeader,
} from '../shared';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportRecentCasesProps {
  /**
   * Support cases used to populate the recent cases section.
   */
  cases: AdminSupportCase[];

  /**
   * Maximum number of recent cases to display.
   *
   * Defaults to 5.
   */
  limit?: number;

  /**
   * Optional callback invoked when a case is selected.
   */
  onSelectCase?: (supportCasePublicId: string) => void;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportRecentCases({
  cases,
  limit = 5,
  onSelectCase,
  className,
}: AdminSupportRecentCasesProps) {
  // ---------------------------------------------------------------------------
  // Prepare Recent Cases
  // ---------------------------------------------------------------------------

  const recentCases = [...cases]
    .sort(
      (first, second) =>
        new Date(second.openedAt).getTime() -
        new Date(first.openedAt).getTime(),
    )
    .slice(0, Math.max(0, limit));

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Recently opened support cases"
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
        title="Recent Support Cases"
        description="The latest cases opened in the Support Control Center."
        leadingContent={
          <LifeBuoy
            className="h-5 w-5 text-[var(--foreground-muted)]"
            aria-hidden="true"
          />
        }
      />

      {/* ------------------------------------------------------------------ */}
      {/* Empty State                                                        */}
      {/* ------------------------------------------------------------------ */}

      {recentCases.length === 0 ? (
        <div className="mt-4">
          <AdminSupportEmptyState
            title="No recent cases"
            description="Newly opened support cases will appear here."
          />
        </div>
      ) : (
        /* ---------------------------------------------------------------- */
        /* Recent Cases List                                                */
        /* ---------------------------------------------------------------- */

        <div className="mt-5 divide-y divide-[var(--border-subtle)]">
          {recentCases.map((supportCase) => {
            const caseContent = (
              <>
                {/* Case Information */}

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[var(--foreground)]">
                    {supportCase.subject}
                  </p>

                  <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                    Case #{supportCase.publicId}
                  </p>

                  {/* Status and Priority */}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-[var(--radius-sm)] bg-[var(--background-muted)] px-2 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
                      {getAdminSupportCaseStatusLabel(
                        supportCase.status,
                      )}
                    </span>

                    <span className="inline-flex items-center rounded-[var(--radius-sm)] bg-[var(--background-muted)] px-2 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
                      {getAdminSupportCasePriorityLabel(
                        supportCase.priority,
                      )}
                    </span>
                  </div>

                  {/* Opening Date */}

                  <div className="mt-3 flex items-center gap-1.5 text-xs text-[var(--foreground-muted)]">
                    <CalendarDays
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />

                    <span>
                      Opened {formatAdminSupportDate(supportCase.openedAt)}
                    </span>
                  </div>
                </div>

                {/* Navigation Indicator */}

                {onSelectCase && (
                  <ChevronRight
                    className="mt-1 h-5 w-5 shrink-0 text-[var(--foreground-muted)]"
                    aria-hidden="true"
                  />
                )}
              </>
            );

            return (
              <div
                key={supportCase.publicId}
                className="py-4 first:pt-0 last:pb-0"
              >
                {onSelectCase ? (
                  <button
                    type="button"
                    onClick={() => onSelectCase(supportCase.publicId)}
                    className={[
                      'flex',
                      'w-full',
                      'items-start',
                      'gap-4',
                      'rounded-[var(--radius-md)]',
                      'text-left',
                      'outline-none',
                      'transition-colors',
                      'hover:bg-[var(--background-subtle)]',
                      'focus-visible:ring-2',
                      'focus-visible:ring-[var(--brand)]/30',
                      'focus-visible:ring-offset-2',
                    ].join(' ')}
                  >
                    {caseContent}
                  </button>
                ) : (
                  <div className="flex items-start gap-4">
                    {caseContent}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportRecentCases;
