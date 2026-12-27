
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Participant Status
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display a participant's boarding lifecycle status;
// - provide consistent visual status indicators;
// - safely handle unknown status values.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import {
  JourneyBoardingParticipantStatus as ParticipantStatus,
} from '../../../models/provider-journey-boarding.enums';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingParticipantStatusProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly status: string;
}

// =============================================================================
// Status Presentation
// =============================================================================

interface StatusPresentation {
  readonly label: string;
  readonly className: string;
}

const STATUS_PRESENTATION: Record<string, StatusPresentation> = {
  [ParticipantStatus.EXPECTED]: {
    label: 'Expected',
    className:
      'border-blue-500/20 bg-blue-500/10 text-blue-700 dark:text-blue-400',
  },

  [ParticipantStatus.BOARDED]: {
    label: 'Boarded',
    className:
      'border-green-500/20 bg-green-500/10 text-green-700 dark:text-green-400',
  },

  [ParticipantStatus.WITHDRAWN]: {
    label: 'Withdrawn',
    className:
      'border-amber-500/20 bg-amber-500/10 text-amber-700 dark:text-amber-400',
  },

  [ParticipantStatus.NO_SHOW]: {
    label: 'No-show',
    className:
      'border-red-500/20 bg-red-500/10 text-red-700 dark:text-red-400',
  },

  [ParticipantStatus.REMOVED]: {
    label: 'Removed',
    className:
      'border-zinc-500/20 bg-zinc-500/10 text-zinc-700 dark:text-zinc-400',
  },
};

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingParticipantStatus({
  status,
  className,
  ...badgeProps
}: JourneyBoardingParticipantStatusProps) {
  const presentation = STATUS_PRESENTATION[status] ?? {
    label: status || 'Unknown',
    className:
      'border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]',
  };

  return (
    <span
      {...badgeProps}
      className={[
        'inline-flex items-center rounded-full border px-2.5 py-1',
        'text-xs font-medium leading-none',
        presentation.className,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {presentation.label}
    </span>
  );
}

export default JourneyBoardingParticipantStatus;
