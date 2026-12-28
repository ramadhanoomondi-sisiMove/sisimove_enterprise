
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Operations Page
// -----------------------------------------------------------------------------

import { useParams } from 'next/navigation';

import {
  JourneyBoardingOverview,
} from '@/features/journey/manage/components/boarding/overview/JourneyBoardingOverview';

import {
  JourneyBoardingOperations,
} from '@/features/journey/manage/components/boarding/operations/JourneyBoardingOperations';

import {
  JourneyBoardingParticipants,
} from '@/features/journey/manage/components/boarding/participants/JourneyBoardingParticipants';

import {
  JourneyBoardingTimeline,
} from '@/features/journey/manage/components/boarding/activity/JourneyBoardingTimeline';

import {
  useProviderJourneyBoardingOperations,
} from '@/features/journey/manage/hooks/useProviderJourneyBoardingOperations';

import {
  useProviderJourneyBoardingMutations,
} from '@/features/journey/manage/hooks/useProviderJourneyBoardingMutations';

// =============================================================================
// Helpers
// =============================================================================

function getErrorMessage(error: unknown): string | null {
  if (error instanceof Error) {
    return error.message;
  }

  if (typeof error === 'string') {
    return error;
  }

  return null;
}

// =============================================================================
// Page
// =============================================================================

export default function JourneyBoardingPage() {
  const params = useParams<{ publicId: string }>();
  const journeyPublicId = params.publicId;

  const operations = useProviderJourneyBoardingOperations({
    journeyPublicId,
    enabled: Boolean(journeyPublicId),
  });

  const mutations = useProviderJourneyBoardingMutations({
    journeyPublicId,
  });

  const {
    boarding,
    boardingPublicId,
    participants,
    events,
    summary,
    sections,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = operations;

  const hasBoarding = Boolean(boarding && boardingPublicId);

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading && !boarding) {
    return (
      <main className="page-container py-6 sm:py-8">
        <div className="mx-auto max-w-5xl space-y-5">
          <div className="h-8 w-56 animate-pulse rounded-lg bg-[var(--muted)]" />
          <div className="h-40 animate-pulse rounded-xl bg-[var(--muted)]" />
          <div className="h-28 animate-pulse rounded-xl bg-[var(--muted)]" />
          <div className="h-56 animate-pulse rounded-xl bg-[var(--muted)]" />
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------------------
  // Boarding Load Error
  // ---------------------------------------------------------------------------

  if (isError && !boarding) {
    return (
      <main className="page-container py-6 sm:py-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <h1 className="text-lg font-semibold">
            Unable to load boarding
          </h1>

          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            {getErrorMessage(error) ??
              'Something went wrong while loading boarding information.'}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-4 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-white"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------------------
  // Boarding Not Available
  // ---------------------------------------------------------------------------

  if (!hasBoarding || !boarding || !boardingPublicId) {
    return (
      <main className="page-container py-6 sm:py-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
          <h1 className="text-lg font-semibold">
            Boarding unavailable
          </h1>

          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Boarding information is not available for this journey.
          </p>
        </div>
      </main>
    );
  }

  // ---------------------------------------------------------------------------
  // Operation Errors
  // ---------------------------------------------------------------------------

  const operationErrors = {
    start: getErrorMessage(mutations.startJourneyError),
    cancel: getErrorMessage(mutations.cancelBoardingError),
    'board-passenger': getErrorMessage(mutations.boardPassengerError),
    'mark-no-show': getErrorMessage(mutations.markPassengerNoShowError),
    'withdraw-participant': getErrorMessage(
      mutations.withdrawParticipantError,
    ),
    'remove-participant': getErrorMessage(
      mutations.removeParticipantError,
    ),
  };

  // ---------------------------------------------------------------------------
  // Active Operation
  // ---------------------------------------------------------------------------

  const submittingOperation = mutations.isStartingJourney
    ? 'start'
    : mutations.isCancellingBoarding
      ? 'cancel'
      : mutations.isBoardingPassenger
        ? 'board-passenger'
        : mutations.isMarkingPassengerNoShow
          ? 'mark-no-show'
          : mutations.isWithdrawingParticipant
            ? 'withdraw-participant'
            : mutations.isRemovingParticipant
              ? 'remove-participant'
              : null;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <main className="page-container py-6 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-8">

        {/* Page Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Journey boarding
            </h1>

            <p className="mt-1 text-sm text-[var(--muted-foreground)]">
              Manage passenger boarding and journey operations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium disabled:opacity-50"
          >
            {isFetching ? 'Refreshing…' : 'Refresh'}
          </button>
        </header>

        {/* Boarding Overview */}
        <JourneyBoardingOverview
          boarding={boarding}
          summary={summary}
        />

        {/* Boarding Operations */}
        <JourneyBoardingOperations
          participants={participants}
          boardedParticipantsCount={summary.boardedParticipantsCount}
          expectedParticipantsCount={summary.expectedParticipantsCount}

          onBoardPassenger={async (participantPublicId) => {
            await mutations.boardPassenger({
              journeyBoardingPublicId: boardingPublicId,
              participantPublicId,
            });
          }}

          onMarkNoShow={async (participantPublicId) => {
            await mutations.markPassengerNoShow({
              journeyBoardingPublicId: boardingPublicId,
              request: {
                participantPublicId,
              },
            });
          }}

          onWithdrawParticipant={async (participantPublicId) => {
            await mutations.withdrawParticipant({
              journeyBoardingPublicId: boardingPublicId,
              request: {
                participantPublicId,
              },
            });
          }}

          onRemoveParticipant={async (participantPublicId) => {
            await mutations.removeParticipant({
              journeyBoardingPublicId: boardingPublicId,
              participantPublicId,
            });
          }}

          onStartJourney={async () => {
            await mutations.startJourney({
              journeyBoardingPublicId: boardingPublicId,
            });
          }}

          onCancelBoarding={async () => {
            await mutations.cancelBoarding({
              journeyBoardingPublicId: boardingPublicId,
            });
          }}

          isSubmitting={mutations.isSubmitting}
          submittingOperation={submittingOperation}
          operationErrors={operationErrors}
        />

        {/* Participants */}
        <JourneyBoardingParticipants
          participants={participants}
          section={sections.participants}
        />

        {/* Boarding Activity */}
        <JourneyBoardingTimeline
          events={events}
          isLoading={sections.events.status === 'loading'}
          error={sections.events.error ?? null}
          emptyMessage="No boarding activity has been recorded yet."
        />

      </div>
    </main>
  );
}
