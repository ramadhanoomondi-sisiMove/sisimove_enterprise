
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Waypoint List
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display Journey intermediate stops.
 * - Preserve the configured waypoint sequence.
 * - Show pickup and drop-off permissions.
 *
 * Architecture:
 * - Presentation-only component.
 * - Reuses ProviderJourneyDetailWaypoint.
 * - Does not introduce duplicate waypoint contracts.
 *
 * -----------------------------------------------------------------------------
 */

import type {
  ProviderJourneyDetailWaypoint,
} from '../../models/provider-journey-detail.model';

import {
  Card,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface JourneyWaypointListProps {
  readonly waypoints: readonly ProviderJourneyDetailWaypoint[];
}

// =============================================================================
// Helpers
// =============================================================================

function getWaypointTypeLabel(
  type: ProviderJourneyDetailWaypoint['type'],
): string {
  return type.replaceAll('_', ' ').toLowerCase();
}

// =============================================================================
// Component
// =============================================================================

export function JourneyWaypointList({
  waypoints,
}: JourneyWaypointListProps) {
  const orderedWaypoints = [...waypoints].sort(
    (a, b) => a.sequence - b.sequence,
  );

  return (
    <Card variant="outlined" padding="md">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Intermediate stops
          </h3>

          <span className="text-sm tabular-nums text-[var(--foreground-muted)]">
            {waypoints.length}
          </span>
        </div>

        {orderedWaypoints.length === 0 ? (
          <p className="text-sm text-[var(--foreground-muted)]">
            No intermediate stops have been added to this Journey.
          </p>
        ) : (
          <ol className="space-y-4">
            {orderedWaypoints.map((waypoint, index) => (
              <li
                key={waypoint.publicId}
                className="relative flex gap-3"
              >
                <div className="flex shrink-0 flex-col items-center">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[var(--background-muted)] text-xs font-semibold tabular-nums text-[var(--foreground-secondary)]">
                    {index + 1}
                  </span>

                  {index < orderedWaypoints.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="mt-1 min-h-5 w-px flex-1 bg-[var(--border)]"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-2 pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="break-words text-sm font-medium text-[var(--foreground)]">
                      {waypoint.name}
                    </p>

                    <span className="rounded-md bg-[var(--background-muted)] px-2 py-0.5 text-xs capitalize text-[var(--foreground-secondary)]">
                      {getWaypointTypeLabel(waypoint.type)}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span
                      className={
                        waypoint.pickupAllowed
                          ? 'text-xs text-[var(--success)]'
                          : 'text-xs text-[var(--foreground-muted)]'
                      }
                    >
                      Pickup {waypoint.pickupAllowed ? 'allowed' : 'not allowed'}
                    </span>

                    <span
                      aria-hidden="true"
                      className="text-xs text-[var(--foreground-subtle)]"
                    >
                      ·
                    </span>

                    <span
                      className={
                        waypoint.dropoffAllowed
                          ? 'text-xs text-[var(--success)]'
                          : 'text-xs text-[var(--foreground-muted)]'
                      }
                    >
                      Drop-off {waypoint.dropoffAllowed ? 'allowed' : 'not allowed'}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </Card>
  );
}
