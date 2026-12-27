
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Status
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - present the current Journey Boarding lifecycle status;
// - provide readable labels and visual status treatments;
// - handle unknown status values without misrepresenting them.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import {
  JourneyBoardingStatus as JourneyBoardingStatusEnum,
} from '../../../models/provider-journey-boarding.enums';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingStatusProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly status: string;
}

// =============================================================================
// Status Presentation
// =============================================================================

const STATUS_PRESENTATION: Record<
  string,
  {
    label: string;
    className: string;
  }
> = {
  [JourneyBoardingStatusEnum.NOT_STARTED]: {
    label: 'Not started',
    className:
      'border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]',
  },

  [JourneyBoardingStatusEnum.BOARDING]: {
    label: 'Boarding',
    className:
      'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950 dark:text-blue-300',
  },

  [JourneyBoardingStatusEnum.STARTED]: {
    label: 'Journey started',
    className:
      'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300',
  },

  [JourneyBoardingStatusEnum.CANCELLED]: {
    label: 'Cancelled',
    className:
      'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300',
  },
};

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingStatus({
  status,
  className,
  ...spanProps
}: JourneyBoardingStatusProps) {
  const presentation = STATUS_PRESENTATION[status] ?? {
    label: status || 'Unknown',
    className:
      'border-[var(--border)] bg-[var(--muted)] text-[var(--muted-foreground)]',
  };

  return (
    <span
      {...spanProps}
      className={[
        'inline-flex w-fit items-center rounded-full border',
        'px-2.5 py-1 text-xs font-semibold leading-5',
        presentation.className,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span
        aria-hidden="true"
        className="mr-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current"
      />

      {presentation.label}
    </span>
  );
}

export default JourneyBoardingStatus;
