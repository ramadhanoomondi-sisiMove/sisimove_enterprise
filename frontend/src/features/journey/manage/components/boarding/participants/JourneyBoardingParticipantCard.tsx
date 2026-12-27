
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Participant Card
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display participant identity;
// - display participant role and lifecycle status;
// - display booking reference when available;
// - display expected and actual boarding timestamps.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBoardingParticipant,
} from '../../../models/provider-journey-boarding-participant.model';

import {
  JourneyBoardingParticipantStatus,
} from './JourneyBoardingParticipantStatus';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingParticipantCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly participant: ProviderJourneyBoardingParticipant;
}

// =============================================================================
// Date Formatting
// =============================================================================

function formatDateTime(
  value: Date | undefined,
): string {
  if (!value) {
    return '—';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingParticipantCard({
  participant,
  className,
  ...cardProps
}: JourneyBoardingParticipantCardProps) {
  return (
    <article
      {...cardProps}
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--card)] p-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <p className="break-all font-mono text-sm font-semibold text-[var(--foreground)]">
            {participant.memberPublicId}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[var(--border)] px-2 py-1 text-xs font-medium text-[var(--muted-foreground)]">
              {participant.role}
            </span>

            {participant.bookingPublicId && (
              <span className="text-xs text-[var(--muted-foreground)]">
                Booking: <span className="break-all font-mono">{participant.bookingPublicId}</span>
              </span>
            )}
          </div>
        </div>

        <div className="shrink-0">
          <JourneyBoardingParticipantStatus
            status={participant.status}
          />
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-[var(--muted-foreground)]">
            Expected at
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {formatDateTime(participant.expectedAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--muted-foreground)]">
            Boarded at
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {formatDateTime(participant.boardedAt)}
          </dd>
        </div>

        {participant.withdrawnAt && (
          <div>
            <dt className="text-xs text-[var(--muted-foreground)]">
              Withdrawn at
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {formatDateTime(participant.withdrawnAt)}
            </dd>
          </div>
        )}

        {participant.noShowAt && (
          <div>
            <dt className="text-xs text-[var(--muted-foreground)]">
              No-show recorded at
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {formatDateTime(participant.noShowAt)}
            </dd>
          </div>
        )}

        {participant.removedAt && (
          <div>
            <dt className="text-xs text-[var(--muted-foreground)]">
              Removed at
            </dt>
            <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
              {formatDateTime(participant.removedAt)}
            </dd>
          </div>
        )}
      </dl>
    </article>
  );
}

export default JourneyBoardingParticipantCard;
