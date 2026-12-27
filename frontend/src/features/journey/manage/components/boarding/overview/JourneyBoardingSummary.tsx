
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Summary
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display boarding participant totals;
// - display participant counts by lifecycle status;
// - display the number of recorded boarding events;
// - present the supplied operations summary without recalculating it.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBoardingOperationsSummary,
} from '../../../models/provider-journey-boarding-operations.model';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingSummaryProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly summary: ProviderJourneyBoardingOperationsSummary;
}

// =============================================================================
// Summary Item
// =============================================================================

interface SummaryItemProps {
  readonly label: string;
  readonly value: number;
  readonly description: string;
}

function SummaryItem({
  label,
  value,
  description,
}: SummaryItemProps) {
  return (
    <div className="min-w-0 rounded-lg border border-[var(--border)] bg-[var(--card)] p-4">
      <p className="text-xs font-medium text-[var(--muted-foreground)]">
        {label}
      </p>

      <p className="mt-2 text-2xl font-semibold tabular-nums text-[var(--foreground)]">
        {value}
      </p>

      <p className="mt-1 text-xs text-[var(--muted-foreground)]">
        {description}
      </p>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingSummary({
  summary,
  className,
  ...containerProps
}: JourneyBoardingSummaryProps) {
  const items: readonly SummaryItemProps[] = [
    {
      label: 'Total participants',
      value: summary.participantsCount,
      description: 'Registered participants',
    },
    {
      label: 'Boarded',
      value: summary.boardedParticipantsCount,
      description: 'Successfully boarded',
    },
    {
      label: 'Expected',
      value: summary.expectedParticipantsCount,
      description: 'Awaiting boarding',
    },
    {
      label: 'Withdrawn',
      value: summary.withdrawnParticipantsCount,
      description: 'Withdrawn participants',
    },
    {
      label: 'No-show',
      value: summary.noShowParticipantsCount,
      description: 'Recorded as no-show',
    },
    {
      label: 'Removed',
      value: summary.removedParticipantsCount,
      description: 'Removed participants',
    },
    {
      label: 'Events',
      value: summary.eventsCount,
      description: 'Recorded boarding events',
    },
  ];

  return (
    <div
      {...containerProps}
      className={[
        'w-full',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Boarding summary
        </h3>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Overview of participant and boarding activity.
        </p>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <SummaryItem
            key={item.label}
            {...item}
          />
        ))}
      </dl>
    </div>
  );
}

export default JourneyBoardingSummary;
