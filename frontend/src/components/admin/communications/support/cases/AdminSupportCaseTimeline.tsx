
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Timeline
// -----------------------------------------------------------------------------
//
// Displays the recorded lifecycle timeline of a support case.
//
// Responsibilities:
//
// - Display when the case was opened.
// - Display resolution, closure, and cancellation timestamps when available.
// - Present lifecycle events in chronological order.
// - Highlight the current case status.
// - Handle cases with no additional lifecycle events.
//
// Data is derived from the AdminSupportCase model.
//
// This component does not fetch activity records or infer events that are not
// represented by recorded lifecycle timestamps.
//
// -----------------------------------------------------------------------------

import {
  CalendarDays,
  CheckCircle2,
  CircleDot,
  Lock,
  XCircle,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import type { AdminSupportCase } from '@/features/admin/communications/support';

import { formatAdminSupportDateTime } from '@/features/admin/communications/support/utils';

import { AdminSupportCaseStatusBadge } from './AdminSupportCaseStatusBadge';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCaseTimelineProps {
  /** Support case whose lifecycle should be displayed. */
  supportCase: AdminSupportCase;

  /** Additional container classes. */
  className?: string;
}

interface LifecycleEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  icon: LucideIcon;
  variant: 'default' | 'success' | 'danger';
}

// =============================================================================
// Constants
// =============================================================================

const EVENT_STYLES: Record<
  LifecycleEvent['variant'],
  {
    icon: string;
    marker: string;
  }
> = {
  default: {
    icon: 'text-slate-500 dark:text-slate-400',
    marker: 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900',
  },

  success: {
    icon: 'text-green-600 dark:text-green-400',
    marker: 'border-green-300 bg-green-50 dark:border-green-800 dark:bg-green-950',
  },

  danger: {
    icon: 'text-red-600 dark:text-red-400',
    marker: 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950',
  },
};

// =============================================================================
// Helpers
// =============================================================================

function buildLifecycleEvents(
  supportCase: AdminSupportCase,
): LifecycleEvent[] {
  const events: LifecycleEvent[] = [
    {
      id: 'opened',
      title: 'Case opened',
      description: 'The support case was created.',
      date: supportCase.openedAt,
      icon: CircleDot,
      variant: 'default',
    },
  ];

  if (supportCase.resolvedAt) {
    events.push({
      id: 'resolved',
      title: 'Case resolved',
      description: 'A resolution was recorded for this case.',
      date: supportCase.resolvedAt,
      icon: CheckCircle2,
      variant: 'success',
    });
  }

  if (supportCase.closedAt) {
    events.push({
      id: 'closed',
      title: 'Case closed',
      description: 'The support case was closed.',
      date: supportCase.closedAt,
      icon: Lock,
      variant: 'default',
    });
  }

  if (supportCase.cancelledAt) {
    events.push({
      id: 'cancelled',
      title: 'Case cancelled',
      description: 'The support case was cancelled.',
      date: supportCase.cancelledAt,
      icon: XCircle,
      variant: 'danger',
    });
  }

  return events.sort(
    (first, second) =>
      first.date.getTime() - second.date.getTime(),
  );
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseTimeline({
  supportCase,
  className,
}: AdminSupportCaseTimelineProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const events = buildLifecycleEvents(supportCase);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-labelledby="support-case-timeline-heading"
      className={className}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
        {/* ------------------------------------------------------------------ */}
        {/* Section Heading                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <CalendarDays
                className="h-5 w-5 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />

              <h2
                id="support-case-timeline-heading"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Case timeline
              </h2>
            </div>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Recorded lifecycle events for this support case.
            </p>
          </div>

          <AdminSupportCaseStatusBadge
            status={supportCase.status}
          />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Timeline Events                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div className="mt-6">
          <ol className="relative">
            {events.map((event, index) => {
              const Icon = event.icon;
              const styles = EVENT_STYLES[event.variant];
              const isLast = index === events.length - 1;

              return (
                <li
                  key={event.id}
                  className="relative flex gap-4 pb-6 last:pb-0"
                >
                  {/* Timeline Connector */}

                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-slate-200 dark:bg-slate-800"
                    />
                  ) : null}

                  {/* Event Marker */}

                  <span
                    className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${styles.marker}`}
                  >
                    <Icon
                      className={`h-4 w-4 ${styles.icon}`}
                      aria-hidden="true"
                    />
                  </span>

                  {/* Event Content */}

                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {event.title}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {event.description}
                        </p>
                      </div>

                      <time
                        dateTime={event.date.toISOString()}
                        className="shrink-0 text-xs text-slate-500 dark:text-slate-400"
                      >
                        {formatAdminSupportDateTime(event.date)}
                      </time>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Timeline Limitation                                                */}
        {/* ------------------------------------------------------------------ */}

        <div className="mt-6 border-t border-slate-200 pt-3 dark:border-slate-800">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            This timeline displays recorded case lifecycle timestamps. Messages,
            notes, assignments, and other activity records are displayed in
            their respective sections.
          </p>
        </div>
      </div>
    </section>
  );
}

export default AdminSupportCaseTimeline;
