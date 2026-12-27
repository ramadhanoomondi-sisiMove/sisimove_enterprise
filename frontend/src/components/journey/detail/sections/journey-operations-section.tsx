
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Operations Section
// -----------------------------------------------------------------------------
//
// Authenticated operational overview of a provider's Journey.
//
// Responsibilities:
// - present Journey lifecycle information;
// - present associated Booking summaries;
// - present Boarding information;
// - present Journey Completion information;
// - present Journey Settlement information.
//
// Non-responsibilities:
// - no Journey fetching;
// - no Booking mutations;
// - no Boarding mutations;
// - no Completion mutations;
// - no Settlement mutations;
// - no financial calculations;
// - no lifecycle inference.
//
// All operational projections are supplied by the authenticated Journey
// detail query. Their owning bounded contexts remain authoritative.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Journey Models
// -----------------------------------------------------------------------------

import type { MyJourney } from "@/features/journey/models";

// -----------------------------------------------------------------------------
// Journey Presentation
// -----------------------------------------------------------------------------

import { JourneyLifecycle } from '../journey-lifecycle';

// -----------------------------------------------------------------------------
// Shared Journey Summaries
// -----------------------------------------------------------------------------

import {
  JourneyBookingsSummary,
  JourneyBoardingSummary,
} from '@/components/journey/shared';

// =============================================================================
// Props
// =============================================================================

export interface JourneyOperationsSectionProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly journey: MyJourney;
}

// =============================================================================
// Completion
// =============================================================================

function JourneyCompletionSummary({
  journey,
}: {
  readonly journey: MyJourney;
}) {
  const completion = journey.completion;

  if (completion === null) {
    return null;
  }

  return (
    <article
      aria-labelledby="journey-completion-heading"
      className={cn(
        'rounded-[var(--radius-xl)]',
        'border border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-4 sm:p-5',
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3
            id="journey-completion-heading"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Journey completion
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Completion confirmation and dispute information.
          </p>
        </div>

        <span className="rounded-full border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-1 text-xs font-semibold text-[var(--foreground-secondary)]">
          {completion.status}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Confirmations received
          </dt>

          <dd className="mt-1 text-lg font-semibold text-[var(--foreground)]">
            {completion.confirmedCount}
            <span className="text-sm font-normal text-[var(--foreground-muted)]">
              {' '} / {completion.requiredConfirmations}
            </span>
          </dd>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Disputes recorded
          </dt>

          <dd className="mt-1 text-lg font-semibold text-[var(--foreground)]">
            {completion.disputes.length}
          </dd>
        </div>
      </dl>

      {completion.completionRequestedAt && (
        <p className="mt-3 text-xs text-[var(--foreground-muted)]">
          Completion requested:{' '}
          <time dateTime={completion.completionRequestedAt}>
            {completion.completionRequestedAt}
          </time>
        </p>
      )}

      {completion.confirmedAt && (
        <p className="mt-2 text-xs text-[var(--foreground-muted)]">
          Confirmed:{' '}
          <time dateTime={completion.confirmedAt}>
            {completion.confirmedAt}
          </time>
        </p>
      )}
    </article>
  );
}

// =============================================================================
// Settlement
// =============================================================================

function JourneySettlementSummary({
  journey,
}: {
  readonly journey: MyJourney;
}) {
  const settlement = journey.settlement;

  if (settlement === null) {
    return null;
  }

  return (
    <article
      aria-labelledby="journey-settlement-heading"
      className={cn(
        'rounded-[var(--radius-xl)]',
        'border border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-4 sm:p-5',
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3
            id="journey-settlement-heading"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Journey settlement
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Settlement information supplied by the Financial domain.
          </p>
        </div>

        <span className="rounded-full border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-1 text-xs font-semibold text-[var(--foreground-secondary)]">
          {settlement.status}
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Settlement reference
          </dt>

          <dd className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">
            {settlement.publicId}
          </dd>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3">
          <dt className="text-xs text-[var(--foreground-muted)]">
            Financial transaction
          </dt>

          <dd className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">
            {settlement.financialTransactionPublicId ?? 'Not assigned'}
          </dd>
        </div>
      </dl>

      {settlement.submittedAt && (
        <p className="mt-3 text-xs text-[var(--foreground-muted)]">
          Submitted:{' '}
          <time dateTime={settlement.submittedAt}>
            {settlement.submittedAt}
          </time>
        </p>
      )}

      {settlement.completedAt && (
        <p className="mt-2 text-xs text-[var(--foreground-muted)]">
          Completed:{' '}
          <time dateTime={settlement.completedAt}>
            {settlement.completedAt}
          </time>
        </p>
      )}

      {settlement.failureReason && (
        <div
          role="status"
          className="mt-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-subtle)] p-3"
        >
          <p className="text-xs font-semibold text-[var(--foreground-secondary)]">
            Settlement information
          </p>

          <p className="mt-1 text-sm text-[var(--foreground)]">
            {settlement.failureReason}
          </p>
        </div>
      )}
    </article>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyOperationsSection({
  journey,
  className,
  ...props
}: JourneyOperationsSectionProps) {
  const hasOperations =
    journey.bookings.length > 0 ||
    journey.boarding !== null ||
    journey.completion !== null ||
    journey.settlement !== null;

  return (
    <section
      {...props}
      aria-label="Journey operations"
      className={cn(
        'min-w-0 space-y-5',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Section Heading                                                     */}
      {/* ------------------------------------------------------------------- */}

      <header>
        <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
          Journey operations
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Monitor the Journey lifecycle, bookings, boarding, completion and
          settlement.
        </p>
      </header>

      {/* ------------------------------------------------------------------- */}
      {/* Lifecycle                                                           */}
      {/* ------------------------------------------------------------------- */}

      <JourneyLifecycle
        journey={{
          status: journey.status,
          publishedAt: journey.publishedAt,
          startedAt: journey.startedAt,
          completionRequestedAt: journey.completionRequestedAt,
          completedAt: journey.completedAt,
          cancelledAt: journey.cancelledAt,
          expiredAt: journey.expiredAt,
        }}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Booking Summary                                                     */}
      {/* ------------------------------------------------------------------- */}

      <JourneyBookingsSummary
        bookings={journey.bookings}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Boarding Summary                                                    */}
      {/* ------------------------------------------------------------------- */}

      <JourneyBoardingSummary
        boarding={journey.boarding}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Completion                                                          */}
      {/* ------------------------------------------------------------------- */}

      <JourneyCompletionSummary journey={journey} />

      {/* ------------------------------------------------------------------- */}
      {/* Settlement                                                          */}
      {/* ------------------------------------------------------------------- */}

      <JourneySettlementSummary journey={journey} />

      {/* ------------------------------------------------------------------- */}
      {/* Empty Operational State                                             */}
      {/* ------------------------------------------------------------------- */}

      {!hasOperations && (
        <div className="rounded-[var(--radius-xl)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-sm text-[var(--foreground-muted)]">
            No booking, boarding, completion or settlement records are
            currently associated with this Journey.
          </p>
        </div>
      )}
    </section>
  );
}

export default JourneyOperationsSection;
