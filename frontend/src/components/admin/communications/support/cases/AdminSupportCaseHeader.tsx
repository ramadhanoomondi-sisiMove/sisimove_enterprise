
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Header
// -----------------------------------------------------------------------------
//
// Displays the primary identity and summary information for a support case.
//
// Responsibilities:
//
// - Display the support case subject and public identifier.
// - Display status, priority, and category badges.
// - Display the case description when available.
// - Display the case opening date.
// - Display linked reference information when available.
// - Provide an optional actions slot for parent-level controls.
//
// This component is presentational and does not perform API requests
// or mutate support case records.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import { CalendarDays, Link2, Ticket } from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminSupportCase } from '@/features/admin/communications/support';

import { formatAdminSupportDateTime } from '@/features/admin/communications/support/utils';

import { AdminSupportCaseCategoryBadge } from './AdminSupportCaseCategoryBadge';
import { AdminSupportCasePriorityBadge } from './AdminSupportCasePriorityBadge';
import { AdminSupportCaseStatusBadge } from './AdminSupportCaseStatusBadge';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCaseHeaderProps {
  /** Support case being displayed. */
  supportCase: AdminSupportCase;

  /** Optional actions rendered in the header. */
  actions?: ReactNode;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatReferenceType(referenceType: string): string {
  return referenceType
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseHeader({
  supportCase,
  actions,
  className,
}: AdminSupportCaseHeaderProps) {
  // ---------------------------------------------------------------------------
  // Derived Values
  // ---------------------------------------------------------------------------

  const hasReference =
    Boolean(supportCase.referenceType) &&
    Boolean(supportCase.referencePublicId);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card className={className}>
      <div className="flex flex-col gap-5">
        {/* ------------------------------------------------------------------ */}
        {/* Heading and Actions                                                */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
              <Ticket
                className="h-5 w-5"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Support case
              </p>

              <h1 className="break-words text-xl font-semibold text-slate-900 dark:text-slate-100">
                {supportCase.subject}
              </h1>

              <p className="mt-1 break-all text-sm text-slate-500 dark:text-slate-400">
                Case ID: {supportCase.publicId}
              </p>
            </div>
          </div>

          {actions ? (
            <div className="flex shrink-0 flex-wrap items-center gap-2">
              {actions}
            </div>
          ) : null}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Case Classification                                                */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-wrap items-center gap-2">
          <AdminSupportCaseStatusBadge
            status={supportCase.status}
          />

          <AdminSupportCasePriorityBadge
            priority={supportCase.priority}
          />

          <AdminSupportCaseCategoryBadge
            category={supportCase.category}
          />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Description                                                        */}
        {/* ------------------------------------------------------------------ */}

        {supportCase.description ? (
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <h2 className="mb-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Case description
            </h2>

            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-600 dark:text-slate-400">
              {supportCase.description}
            </p>
          </div>
        ) : null}

        {/* ------------------------------------------------------------------ */}
        {/* Case Metadata                                                      */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 dark:border-slate-800 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
          {/* Opened Date */}

          <div className="flex items-center gap-2 text-sm">
            <CalendarDays
              className="h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <div className="flex flex-col">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Opened
              </span>

              <time
                dateTime={supportCase.openedAt.toISOString()}
                className="font-medium text-slate-700 dark:text-slate-300"
              >
                {formatAdminSupportDateTime(
                  supportCase.openedAt,
                )}
              </time>
            </div>
          </div>

          {/* Linked Reference */}

          {hasReference ? (
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <Link2
                className="h-4 w-4 shrink-0 text-slate-400"
                aria-hidden="true"
              />

              <div className="flex min-w-0 flex-col">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Related reference
                </span>

                <span className="break-all font-medium text-slate-700 dark:text-slate-300">
                  {formatReferenceType(
                    supportCase.referenceType!,
                  )}
                  {' · '}
                  {supportCase.referencePublicId}
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </Card>
  );
}

export default AdminSupportCaseHeader;
