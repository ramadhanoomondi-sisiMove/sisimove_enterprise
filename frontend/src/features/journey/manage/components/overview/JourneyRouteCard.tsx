/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Route Card
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey origin and destination.
 * - Show the number of intermediate waypoints.
 * - Present route information in a reusable card.
 *
 * Architecture:
 * - Presentation-only component.
 * - Uses the existing ProviderJourneyDetailRoute model.
 * - Does not duplicate route or waypoint data structures.
 * - Reuses the shared Card primitive.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  ProviderJourneyDetailRoute,
} from '../../models/provider-journey-detail.model';

import {
  Card,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface JourneyRouteCardProps {
  /**
   * Journey route information.
   */
  readonly route: ProviderJourneyDetailRoute | null;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyRouteCard({
  route,
}: JourneyRouteCardProps) {
  if (!route) {
    return (
      <Card variant="outlined" padding="md">
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Route
          </h3>

          <p className="text-sm text-[var(--foreground-muted)]">
            Route information is not available.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="outlined" padding="md">
      <div className="space-y-4">
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Journey route
        </h3>

        <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-4">
          <div className="flex flex-col items-center pt-1">
            <span
              aria-hidden="true"
              className="size-3 rounded-full border-2 border-[var(--brand)] bg-[var(--surface)]"
            />

            <span
              aria-hidden="true"
              className="my-1 min-h-6 w-px flex-1 border-l border-dashed border-[var(--border-strong)]"
            />

            <span
              aria-hidden="true"
              className="size-3 rounded-sm bg-[var(--brand)]"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                Origin
              </p>

              <p className="break-words text-sm font-medium text-[var(--foreground)]">
                {route.origin.name}
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
                Destination
              </p>

              <p className="break-words text-sm font-medium text-[var(--foreground)]">
                {route.destination.name}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Intermediate stops
          </span>

          <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {route.waypoints.length}
          </span>
        </div>
      </div>
    </Card>
  );
}