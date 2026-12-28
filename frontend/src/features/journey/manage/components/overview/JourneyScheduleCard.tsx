
// -----------------------------------------------------------------------------
// Path: src/features/journey/manage/components/overview/JourneyScheduleCard.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Schedule Card
//
// Responsibilities:
// - display journey departure and arrival details;
// - display the schedule timezone;
// - handle journeys without a schedule;
// - use shared foundation date formatting utilities.
//
// This component is presentation-only.
// It does not modify or infer schedule values.
//
// -----------------------------------------------------------------------------

'use client';

import type {
  ProviderJourneyDetailSchedule,
} from '../../models/provider-journey-detail.model';

import { Card } from '@/components/ui';

import {
  formatDateTime,
} from '@/foundation/formatters/date';

// =============================================================================
// Props
// =============================================================================

interface JourneyScheduleCardProps {
  readonly schedule: ProviderJourneyDetailSchedule | null;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyScheduleCard({
  schedule,
  className,
}: JourneyScheduleCardProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={className}
    >
      <div className="space-y-4">
        {/* ----------------------------------------------------------------- */}
        {/* Header                                                            */}
        {/* ----------------------------------------------------------------- */}

        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey schedule
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Departure and arrival information.
          </p>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Schedule Content                                                  */}
        {/* ----------------------------------------------------------------- */}

        {!schedule ? (
          <p className="text-sm text-[var(--foreground-muted)]">
            No schedule information is available for this journey.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Departure */}

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                Departure
              </p>

              <p className="mt-1 text-base font-semibold text-[var(--foreground)]">
                {formatDateTime(schedule.departureAt)}
              </p>
            </div>

            {/* Arrival */}

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                Arrival
              </p>

              <p className="mt-1 text-base font-semibold text-[var(--foreground)]">
                {schedule.arrivalAt
                  ? formatDateTime(schedule.arrivalAt)
                  : 'Not specified'}
              </p>
            </div>

            {/* Timezone */}

            <div className="sm:col-span-2">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                Timezone
              </p>

              <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
                {schedule.timezone}
              </p>
            </div>

          </div>
        )}
      </div>
    </Card>
  );
}

export default JourneyScheduleCard;
