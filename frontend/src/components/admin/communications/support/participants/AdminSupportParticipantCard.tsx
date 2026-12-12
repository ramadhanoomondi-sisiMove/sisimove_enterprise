
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Participant Card
// -----------------------------------------------------------------------------
//
// Displays an individual participant associated with a support case.
//
// Responsibilities:
//
// - Display the participant's member public ID.
// - Display the participant's support role.
// - Display active or departed participation status.
// - Display the participant's joined date.
// - Display the participant's departure date when available.
// - Support optional parent-provided participant actions.
//
// This component is presentational and does not perform API requests
// or participant mutations.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import {
  CalendarDays,
  Clock,
  UserRound,
  UserRoundCheck,
  UserRoundMinus,
} from 'lucide-react';

import { Card } from '@/components/ui';

import type {
  AdminSupportParticipant,
  AdminSupportParticipantRole,
} from '@/features/admin/communications/support';

import { formatAdminSupportDateTime } from '@/features/admin/communications/support/utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportParticipantCardProps {
  /** Participant record to display. */
  participant: AdminSupportParticipant;

  /** Optional participant-specific actions. */
  actions?: ReactNode;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Role Labels
// =============================================================================

const PARTICIPANT_ROLE_LABELS: Record<
  AdminSupportParticipantRole,
  string
> = {
  REQUESTER: 'Requester',
  RESPONDENT: 'Respondent',
  SUPPORT_AGENT: 'Support agent',
  REVIEWER: 'Reviewer',
};

// =============================================================================
// Helpers
// =============================================================================

function getParticipantRoleLabel(
  role: AdminSupportParticipantRole,
): string {
  return PARTICIPANT_ROLE_LABELS[role] ?? role;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportParticipantCard({
  participant,
  actions,
  className,
}: AdminSupportParticipantCardProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const isActive = participant.isActive;

  const statusLabel = isActive ? 'Active' : 'Departed';

  const StatusIcon = isActive
    ? UserRoundCheck
    : UserRoundMinus;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card className={className}>
      <div className="flex flex-col gap-4">
        {/* ------------------------------------------------------------------ */}
        {/* Participant Identity                                               */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <UserRound
              className="h-5 w-5"
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="break-all text-sm font-semibold text-slate-900 dark:text-slate-100">
              {participant.memberPublicId}
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Participant ID: {participant.publicId}
            </p>
          </div>

          {/* Participant Status */}

          <span
            className={
              isActive
                ? 'inline-flex shrink-0 items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-950/40 dark:text-green-400'
                : 'inline-flex shrink-0 items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400'
            }
          >
            <StatusIcon
              className="h-3.5 w-3.5"
              aria-hidden="true"
            />

            {statusLabel}
          </span>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Participant Role                                                   */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Role
          </span>

          <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {getParticipantRoleLabel(participant.role)}
          </span>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Participation Dates                                                */}
        {/* ------------------------------------------------------------------ */}

        <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-3 dark:border-slate-800 sm:grid-cols-2">
          {/* Joined Date */}

          <div className="flex items-start gap-2">
            <CalendarDays
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Joined
              </p>

              <time
                dateTime={participant.joinedAt.toISOString()}
                className="mt-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                {formatAdminSupportDateTime(
                  participant.joinedAt,
                )}
              </time>
            </div>
          </div>

          {/* Departure Date */}

          <div className="flex items-start gap-2">
            <Clock
              className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
              aria-hidden="true"
            />

            <div className="min-w-0">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {participant.leftAt ? 'Left' : 'Participation status'}
              </p>

              {participant.leftAt ? (
                <time
                  dateTime={participant.leftAt.toISOString()}
                  className="mt-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
                >
                  {formatAdminSupportDateTime(
                    participant.leftAt,
                  )}
                </time>
              ) : (
                <span className="mt-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {participant.isActive
                    ? 'Currently participating'
                    : 'No departure date recorded'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Optional Actions                                                    */}
        {/* ------------------------------------------------------------------ */}

        {actions ? (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            {actions}
          </div>
        ) : null}
      </div>
    </Card>
  );
}

export default AdminSupportParticipantCard;
