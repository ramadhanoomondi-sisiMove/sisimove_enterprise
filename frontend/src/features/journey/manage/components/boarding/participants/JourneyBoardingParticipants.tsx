//features/journey/manage/components/boarding/participants/JourneyBoardingParticipants.tsx

// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Participants
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the boarding participants section;
// - handle loading, error, empty, and populated states;
// - delegate participant presentation to JourneyBoardingParticipantCard.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBoardingParticipant,
} from '../../../models/provider-journey-boarding-participant.model';

import type {
  ProviderJourneyBoardingSectionState,
} from '../../../models/provider-journey-boarding-operations.model';

import {
  JourneyBoardingParticipantCard,
} from './JourneyBoardingParticipantCard';

import {
  JourneyBoardingParticipantSkeleton,
} from './JourneyBoardingParticipantSkeleton';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingParticipantsProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly participants: readonly ProviderJourneyBoardingParticipant[];
  readonly section: ProviderJourneyBoardingSectionState;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingParticipants({
  participants,
  section,
  className,
  ...sectionProps
}: JourneyBoardingParticipantsProps) {
  const isLoading = section.status === 'loading';
  const hasError = section.status === 'error';
  const isEmpty =
    !isLoading &&
    !hasError &&
    participants.length === 0;

  return (
    <section
      {...sectionProps}
      className={[
        'w-full space-y-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Participants
          </h3>

          <p className="text-sm text-[var(--muted-foreground)]">
            People registered for this journey&apos;s boarding process.
          </p>
        </div>

        {!isLoading && !hasError && (
          <span className="text-sm font-medium text-[var(--muted-foreground)]">
            {participants.length} {participants.length === 1 ? 'participant' : 'participants'}
          </span>
        )}
      </div>

      {isLoading && (
        <div
          className="space-y-3"
          aria-label="Loading participants"
          aria-busy="true"
        >
          {Array.from({ length: 3 }, (_, index) => (
            <JourneyBoardingParticipantSkeleton key={index} />
          ))}
        </div>
      )}

      {hasError && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/20 bg-red-500/5 p-4"
        >
          <p className="text-sm font-medium text-[var(--foreground)]">
            Unable to load participants
          </p>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            {section.error || 'An unexpected error occurred while loading participants.'}
          </p>
        </div>
      )}

      {isEmpty && (
        <div className="rounded-lg border border-dashed border-[var(--border)] px-4 py-8 text-center">
          <p className="text-sm font-medium text-[var(--foreground)]">
            No participants yet
          </p>

          <p className="mt-1 text-sm text-[var(--muted-foreground)]">
            Participants will appear here when they are added to boarding.
          </p>
        </div>
      )}

      {!isLoading && !hasError && participants.length > 0 && (
        <div className="space-y-3">
          {participants.map((participant) => (
            <JourneyBoardingParticipantCard
              key={participant.publicId}
              participant={participant}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default JourneyBoardingParticipants;
