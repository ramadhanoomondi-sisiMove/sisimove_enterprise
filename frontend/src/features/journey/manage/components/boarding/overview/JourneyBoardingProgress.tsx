
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Progress
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - visualize the Journey Boarding lifecycle;
// - identify the current lifecycle stage;
// - represent cancellation as a terminal state;
// - preserve unknown statuses without assigning an incorrect progress stage.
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

export interface JourneyBoardingProgressProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly status: string;
}

// =============================================================================
// Lifecycle Stages
// =============================================================================

const LIFECYCLE_STAGES = [
  {
    value: JourneyBoardingStatusEnum.NOT_STARTED,
    label: 'Not started',
  },
  {
    value: JourneyBoardingStatusEnum.BOARDING,
    label: 'Boarding',
  },
  {
    value: JourneyBoardingStatusEnum.STARTED,
    label: 'Started',
  },
] as const;

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingProgress({
  status,
  className,
  ...containerProps
}: JourneyBoardingProgressProps) {
  const currentIndex = LIFECYCLE_STAGES.findIndex(
    (stage) => stage.value === status,
  );

  const isCancelled =
    status === JourneyBoardingStatusEnum.CANCELLED;

  const isKnownStatus =
    currentIndex !== -1 || isCancelled;

  if (!isKnownStatus) {
    return (
      <div
        {...containerProps}
        className={[
          'rounded-lg border border-[var(--border)]',
          'bg-[var(--muted)] p-4',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <p className="text-sm font-medium text-[var(--foreground)]">
          Boarding progress unavailable
        </p>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          The current lifecycle status is not recognized.
        </p>
      </div>
    );
  }

  if (isCancelled) {
    return (
      <div
        {...containerProps}
        className={[
          'rounded-lg border border-red-200',
          'bg-red-50 p-4',
          'dark:border-red-900 dark:bg-red-950',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-100 text-sm font-bold text-red-700 dark:bg-red-900 dark:text-red-300"
          >
            !
          </span>

          <div>
            <p className="text-sm font-semibold text-red-700 dark:text-red-300">
              Boarding cancelled
            </p>

            <p className="mt-1 text-xs text-red-600 dark:text-red-400">
              This boarding process has been cancelled.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      {...containerProps}
      className={[
        'rounded-lg border border-[var(--border)]',
        'bg-[var(--card)] p-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Boarding progress
        </h3>

        <span className="text-xs font-medium text-[var(--muted-foreground)]">
          Step {currentIndex + 1} of {LIFECYCLE_STAGES.length}
        </span>
      </div>

      <ol
        aria-label="Boarding lifecycle progress"
        className="flex items-start"
      >
        {LIFECYCLE_STAGES.map((stage, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <li
              key={stage.value}
              aria-current={isCurrent ? 'step' : undefined}
              className={[
                'relative flex min-w-0 flex-1 flex-col items-center',
                index < LIFECYCLE_STAGES.length - 1
                  ? 'after:absolute after:left-1/2 after:top-3 after:h-0.5 after:w-full after:translate-x-1/2'
                  : '',
                isCompleted
                  ? 'after:bg-emerald-500'
                  : 'after:bg-[var(--border)]',
              ].join(' ')}
            >
              <span
                className={[
                  'relative z-10 flex h-6 w-6 items-center justify-center',
                  'rounded-full border-2 text-xs font-semibold',
                  isCompleted
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : '',
                  isCurrent
                    ? 'border-[var(--primary)] bg-[var(--primary)] text-[var(--primary-foreground)]'
                    : '',
                  !isCompleted && !isCurrent
                    ? 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)]'
                    : '',
                ].join(' ')}
              >
                {isCompleted ? '✓' : index + 1}
              </span>

              <span
                className={[
                  'mt-2 max-w-full px-1 text-center text-xs',
                  isCurrent
                    ? 'font-semibold text-[var(--foreground)]'
                    : isCompleted
                      ? 'font-medium text-emerald-700 dark:text-emerald-400'
                      : 'text-[var(--muted-foreground)]',
                ].join(' ')}
              >
                {stage.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default JourneyBoardingProgress;
