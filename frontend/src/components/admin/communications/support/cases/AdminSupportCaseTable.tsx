
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Table
// -----------------------------------------------------------------------------
//
// Displays support cases in a responsive, accessible table.
//
// Responsibilities:
//
// - Render support case records.
// - Display case status, priority, and category badges.
// - Show requester and assigned agent identifiers.
// - Display case creation timestamps.
// - Support case selection through a parent callback.
// - Handle loading, error, and empty states.
// - Keep filtering, searching, and pagination outside this component.
//
// This component does not perform API requests or mutate support cases.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import { ArrowRight } from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminSupportCase } from '@/features/admin/communications/support';

import { formatAdminSupportDateTime } from '@/features/admin/communications/support/utils';

import { AdminSupportEmptyState } from '../shared/AdminSupportEmptyState';
import { AdminSupportErrorState } from '../shared/AdminSupportErrorState';
import { AdminSupportLoadingState } from '../shared/AdminSupportLoadingState';

import { AdminSupportCaseCategoryBadge } from './AdminSupportCaseCategoryBadge';
import { AdminSupportCasePriorityBadge } from './AdminSupportCasePriorityBadge';
import { AdminSupportCaseStatusBadge } from './AdminSupportCaseStatusBadge';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCaseTableProps {
  /** Support cases to display. */
  cases: readonly AdminSupportCase[];

  /** Whether case data is loading. */
  isLoading?: boolean;

  /** Whether the case query failed. */
  isError?: boolean;

  /** Optional query error. */
  error?: Error | null;

  /** Called when the administrator selects a case. */
  onSelectCase?: (supportCasePublicId: string) => void;

  /** Optional retry callback for failed requests. */
  onRetry?: () => void;

  /** Whether case selection is disabled. */
  disabled?: boolean;

  /** Message displayed when no cases are available. */
  emptyMessage?: string;

  /** Optional content displayed above the table. */
  headerContent?: ReactNode;

  /** Optional content displayed below the table. */
  footerContent?: ReactNode;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const DEFAULT_EMPTY_MESSAGE =
  'No support cases match the current criteria.';

// =============================================================================
// Helpers
// =============================================================================

function formatCaseIdentifier(publicId: string): string {
  return publicId;
}

function formatMemberIdentifier(
  publicId: string | undefined,
): string {
  return publicId?.trim() || '—';
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseTable({
  cases,
  isLoading = false,
  isError = false,
  error = null,
  onSelectCase,
  onRetry,
  disabled = false,
  emptyMessage = DEFAULT_EMPTY_MESSAGE,
  headerContent,
  footerContent,
  className,
}: AdminSupportCaseTableProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const hasCases = cases.length > 0;

  const canSelectCases =
    typeof onSelectCase === 'function' && !disabled;

  // ---------------------------------------------------------------------------
  // Event Handlers
  // ---------------------------------------------------------------------------

  const handleSelectCase = (
    supportCasePublicId: string,
  ): void => {
    if (!canSelectCases) {
      return;
    }

    onSelectCase?.(supportCasePublicId);
  };

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <AdminSupportLoadingState
        variant="skeleton"
        rows={6}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <AdminSupportErrorState
        title="Unable to load support cases"
        description={
          error?.message ??
          'An unexpected error occurred while loading support cases.'
        }
        retryAction={
          onRetry
            ? {
                label: 'Try again',
                onClick: onRetry,
              }
            : undefined
        }
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Empty State
  // ---------------------------------------------------------------------------

  if (!hasCases) {
    return (
      <AdminSupportEmptyState
        title="No support cases found"
        description={emptyMessage}
        className={className}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card className={className}>
      <div className="flex flex-col">
        {/* ------------------------------------------------------------------ */}
        {/* Optional Header                                                    */}
        {/* ------------------------------------------------------------------ */}

        {headerContent ? (
          <div className="border-b border-slate-200 px-4 py-4 dark:border-slate-800">
            {headerContent}
          </div>
        ) : null}

        {/* ------------------------------------------------------------------ */}
        {/* Table                                                              */}
        {/* ------------------------------------------------------------------ */}

        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:bg-slate-900/50 dark:text-slate-400">
              <tr>
                <th scope="col" className="px-4 py-3">
                  Case
                </th>

                <th scope="col" className="px-4 py-3">
                  Category
                </th>

                <th scope="col" className="px-4 py-3">
                  Status
                </th>

                <th scope="col" className="px-4 py-3">
                  Priority
                </th>

                <th scope="col" className="px-4 py-3">
                  Requester
                </th>

                <th scope="col" className="px-4 py-3">
                  Assigned To
                </th>

                <th scope="col" className="px-4 py-3">
                  Opened
                </th>

                {canSelectCases ? (
                  <th
                    scope="col"
                    className="px-4 py-3 text-right"
                  >
                    <span className="sr-only">
                      Actions
                    </span>
                  </th>
                ) : null}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {cases.map((supportCase) => (
                <tr
                  key={supportCase.publicId}
                  className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-900/40"
                >
                  {/* -------------------------------------------------------- */}
                  {/* Case Identity                                            */}
                  {/* -------------------------------------------------------- */}

                  <td className="max-w-[280px] px-4 py-4 align-top">
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-slate-900 dark:text-slate-100">
                        {supportCase.subject}
                      </span>

                      <span className="break-all text-xs text-slate-500 dark:text-slate-400">
                        {formatCaseIdentifier(
                          supportCase.publicId,
                        )}
                      </span>
                    </div>
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Category                                                 */}
                  {/* -------------------------------------------------------- */}

                  <td className="px-4 py-4 align-top">
                    <AdminSupportCaseCategoryBadge
                      category={supportCase.category}
                    />
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Status                                                   */}
                  {/* -------------------------------------------------------- */}

                  <td className="px-4 py-4 align-top">
                    <AdminSupportCaseStatusBadge
                      status={supportCase.status}
                    />
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Priority                                                 */}
                  {/* -------------------------------------------------------- */}

                  <td className="px-4 py-4 align-top">
                    <AdminSupportCasePriorityBadge
                      priority={supportCase.priority}
                    />
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Requester                                                */}
                  {/* -------------------------------------------------------- */}

                  <td className="px-4 py-4 align-top">
                    <span className="break-all text-slate-700 dark:text-slate-300">
                      {formatMemberIdentifier(
                        supportCase.requesterPublicId,
                      )}
                    </span>
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Assignment                                               */}
                  {/* -------------------------------------------------------- */}

                  <td className="px-4 py-4 align-top">
                    <span className="break-all text-slate-700 dark:text-slate-300">
                      {supportCase.isAssigned
                        ? formatMemberIdentifier(
                            supportCase.assignedToPublicId,
                          )
                        : 'Unassigned'}
                    </span>
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Opened Date                                              */}
                  {/* -------------------------------------------------------- */}

                  <td className="whitespace-nowrap px-4 py-4 align-top text-slate-600 dark:text-slate-400">
                    <time
                      dateTime={supportCase.openedAt.toISOString()}
                    >
                      {formatAdminSupportDateTime(
                        supportCase.openedAt,
                      )}
                    </time>
                  </td>

                  {/* -------------------------------------------------------- */}
                  {/* Actions                                                  */}
                  {/* -------------------------------------------------------- */}

                  {canSelectCases ? (
                    <td className="px-4 py-4 text-right align-top">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectCase(
                            supportCase.publicId,
                          )
                        }
                        disabled={disabled}
                        aria-label={`View support case: ${supportCase.subject}`}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:text-blue-400 dark:hover:bg-blue-950/40 dark:hover:text-blue-300"
                      >
                        View

                        <ArrowRight
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </button>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Optional Footer                                                    */}
        {/* ------------------------------------------------------------------ */}

        {footerContent ? (
          <div className="border-t border-slate-200 px-4 py-4 dark:border-slate-800">
            {footerContent}
          </div>
        ) : null}
      </div>
    </Card>
  );
}

export default AdminSupportCaseTable;
