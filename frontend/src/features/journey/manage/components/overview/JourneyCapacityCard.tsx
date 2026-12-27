
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Capacity Card
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display total journey seats;
// - display booked seats;
// - display available seats;
// - provide a visual representation of seat occupancy.
//
// This component is presentation-only.
// -----------------------------------------------------------------------------

import type { ProviderJourneyDetailCapacity } from '../../models/provider-journey-detail.model';

import { Card } from '@/components/ui';

interface JourneyCapacityCardProps {
  readonly capacity: ProviderJourneyDetailCapacity | null;
  readonly className?: string;
}

export function JourneyCapacityCard({
  capacity,
  className,
}: JourneyCapacityCardProps) {
  if (!capacity) {
    return (
      <Card
        variant="outlined"
        padding="md"
        className={className}
      >
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey capacity
          </h3>
          <p className="text-sm text-[var(--foreground-muted)]">
            No capacity information is available for this journey.
          </p>
        </div>
      </Card>
    );
  }

  const totalSeats = Math.max(0, capacity.totalSeats);
  const bookedSeats = Math.max(0, capacity.bookedSeats);
  const availableSeats = Math.max(0, capacity.availableSeats);

  const occupancyPercentage =
    totalSeats > 0
      ? Math.min(100, (bookedSeats / totalSeats) * 100)
      : 0;

  return (
    <Card
      variant="outlined"
      padding="md"
      className={className}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey capacity
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Seat availability and booking overview.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="min-w-0">
            <p className="text-xs text-[var(--foreground-muted)]">
              Total seats
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
              {totalSeats}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-[var(--foreground-muted)]">
              Booked
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--foreground)]">
              {bookedSeats}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-xs text-[var(--foreground-muted)]">
              Available
            </p>
            <p className="mt-1 text-xl font-semibold tabular-nums text-[var(--success)]">
              {availableSeats}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="text-[var(--foreground-muted)]">
              Seat occupancy
            </span>
            <span className="font-medium tabular-nums text-[var(--foreground)]">
              {Math.round(occupancyPercentage)}%
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-[var(--background-muted)]"
            role="progressbar"
            aria-label="Journey seat occupancy"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(occupancyPercentage)}
          >
            <div
              className="h-full rounded-full bg-[var(--brand)] transition-[width] duration-300"
              style={{ width: `${occupancyPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default JourneyCapacityCard;
