
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Overview
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - retrieve one journey through the existing journey detail query hook;
// - coordinate loading, error and success states;
// - compose the journey summary, route map and waypoint list;
// - expose a refresh action for journey details.
//
// Architecture:
// - API communication remains inside the query hook;
// - presentation remains inside the overview components;
// - no duplicated query or journey model definitions.
// -----------------------------------------------------------------------------

import { Button } from '@/components/ui';

import { useProviderJourneyDetails } from '../../hooks/useProviderJourneyDetails';

import { JourneyErrorState } from '../shared/JourneyErrorState';

import { JourneySummaryGrid } from './JourneySummaryGrid';
import { JourneyRouteMap } from './JourneyRouteMap';
import { JourneyWaypointList } from './JourneyWaypointList';
import { JourneyOverviewSkeleton } from './JourneyOverviewSkeleton';

// =============================================================================
// Types
// =============================================================================

export interface JourneyOverviewProps {
  /**
   * Public identifier of the journey being displayed.
   */
  readonly journeyPublicId: string;

  /**
   * Optional additional styling.
   */
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyOverview({
  journeyPublicId,
  className,
}: JourneyOverviewProps) {
  const {
    journey,
    isLoading,
    isError,
    error,
    refetch,
  } = useProviderJourneyDetails(journeyPublicId);

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return <JourneyOverviewSkeleton className={className} />;
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (isError || !journey) {
    return (
      <div className={className}>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]">
          <JourneyErrorState
            title="Unable to load journey"
            description={
              error?.message ??
              'Journey information could not be retrieved. Please try again.'
            }
            retryAction={{
              label: 'Try again',
              type: 'button',
              variant: 'outline',
              onClick: () => {
                void refetch();
              },
            }}
          />
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Overview
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Journey overview"
      className={className}
    >
      <div className="space-y-6">
        {/* Journey summary cards */}
        <JourneySummaryGrid journey={journey} />

        {/* Geographic route */}
        <JourneyRouteMap route={journey.route} />

        {/* Intermediate stops */}
        <JourneyWaypointList
          waypoints={journey.route?.waypoints ?? []}
        />

        {/* Background refresh indicator */}
        <div className="flex items-center justify-end">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              void refetch();
            }}
          >
            Refresh overview
          </Button>
        </div>
      </div>
    </section>
  );
}

export default JourneyOverview;
