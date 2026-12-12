
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Details
// -----------------------------------------------------------------------------
//
// Displays the detailed metadata and lifecycle information for a support case.
//
// Responsibilities:
//
// - Display requester and assigned administrator identifiers.
// - Display case reference information.
// - Display case creation and lifecycle timestamps.
// - Display participant, message, note, and evidence counts.
// - Display resolution availability.
// - Present case information without performing API requests or mutations.
//
// -----------------------------------------------------------------------------

import {
  CalendarDays,
  CheckCircle2,
  FileText,
  MessageSquare,
  Paperclip,
  Users,
  UserRound,
  ClipboardList,
  Link2,
} from 'lucide-react';

import { Card } from '@/components/ui';

import type { AdminSupportCase } from '@/features/admin/communications/support';

import { formatAdminSupportDateTime } from '@/features/admin/communications/support/utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCaseDetailsProps {
  /** Support case whose details should be displayed. */
  supportCase: AdminSupportCase;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseDetails({
  supportCase,
  className,
}: AdminSupportCaseDetailsProps) {
  // ---------------------------------------------------------------------------
  // Derived Values
  // ---------------------------------------------------------------------------

  const lifecycleDates = [
    {
      label: 'Opened',
      value: supportCase.openedAt,
    },
    {
      label: 'Resolved',
      value: supportCase.resolvedAt,
    },
    {
      label: 'Closed',
      value: supportCase.closedAt,
    },
    {
      label: 'Cancelled',
      value: supportCase.cancelledAt,
    },
  ].filter(
    (
      item,
    ): item is {
      label: string;
      value: Date;
    } => item.value instanceof Date,
  );

  const collectionStats = [
    {
      label: 'Participants',
      value: supportCase.participantCount,
      icon: Users,
    },
    {
      label: 'Messages',
      value: supportCase.messageCount,
      icon: MessageSquare,
    },
    {
      label: 'Internal notes',
      value: supportCase.noteCount,
      icon: FileText,
    },
    {
      label: 'Evidence',
      value: supportCase.evidenceCount,
      icon: Paperclip,
    },
  ];

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card className={className}>
      <div className="flex flex-col gap-6">
        {/* ------------------------------------------------------------------ */}
        {/* Section Heading                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Case details
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Requester information, assignment, activity, and lifecycle.
          </p>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Requester and Assignment                                           */}
        {/* ------------------------------------------------------------------ */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Requester */}

          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <UserRound
                className="h-4 w-4 text-slate-400"
                aria-hidden="true"
              />

              <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Requester
              </h3>
            </div>

            <p className="mt-2 break-all text-sm font-semibold text-slate-900 dark:text-slate-100">
              {supportCase.requesterPublicId}
            </p>
          </div>

          {/* Assignment */}

          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Users
                className="h-4 w-4 text-slate-400"
                aria-hidden="true"
              />

              <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Assigned administrator
              </h3>
            </div>

            <p className="mt-2 break-all text-sm font-semibold text-slate-900 dark:text-slate-100">
              {supportCase.isAssigned
                ? supportCase.assignedToPublicId
                : 'Unassigned'}
            </p>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Related Reference                                                  */}
        {/* ------------------------------------------------------------------ */}

        {supportCase.referenceType ||
        supportCase.referencePublicId ? (
          <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Link2
                className="h-4 w-4 text-slate-400"
                aria-hidden="true"
              />

              <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Related reference
              </h3>
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Reference type
                </dt>

                <dd className="mt-1 break-words text-sm font-medium text-slate-900 dark:text-slate-100">
                  {supportCase.referenceType || '—'}
                </dd>
              </div>

              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">
                  Reference ID
                </dt>

                <dd className="mt-1 break-all text-sm font-medium text-slate-900 dark:text-slate-100">
                  {supportCase.referencePublicId || '—'}
                </dd>
              </div>
            </dl>
          </div>
        ) : null}

        {/* ------------------------------------------------------------------ */}
        {/* Activity Counts                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div>
          <div className="mb-3 flex items-center gap-2">
            <ClipboardList
              className="h-4 w-4 text-slate-400"
              aria-hidden="true"
            />

            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Case activity
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {collectionStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-lg border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                    <Icon
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />

                    <span className="text-xs">
                      {stat.label}
                    </span>
                  </div>

                  <p className="mt-2 text-xl font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {stat.value}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Resolution Status                                                  */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <CheckCircle2
              className="h-4 w-4 text-slate-400"
              aria-hidden="true"
            />

            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Resolution record
            </span>
          </div>

          <span
            className={
              supportCase.hasResolution
                ? 'text-sm font-medium text-green-600 dark:text-green-400'
                : 'text-sm font-medium text-slate-500 dark:text-slate-400'
            }
          >
            {supportCase.hasResolution
              ? 'Available'
              : 'Not recorded'}
          </span>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Lifecycle Timeline                                                 */}
        {/* ------------------------------------------------------------------ */}

        <div>
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays
              className="h-4 w-4 text-slate-400"
              aria-hidden="true"
            />

            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Lifecycle dates
            </h3>
          </div>

          <div className="flex flex-col divide-y divide-slate-200 dark:divide-slate-800">
            {lifecycleDates.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {item.label}
                </span>

                <time
                  dateTime={item.value.toISOString()}
                  className="text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  {formatAdminSupportDateTime(item.value)}
                </time>
              </div>
            ))}
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Record Version                                                     */}
        {/* ------------------------------------------------------------------ */}

        <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Record version: {supportCase.version}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default AdminSupportCaseDetails;
