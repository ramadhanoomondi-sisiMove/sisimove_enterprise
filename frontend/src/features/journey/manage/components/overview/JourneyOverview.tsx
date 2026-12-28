
'use client';

// -----------------------------------------------------------------------------
// Path: src/features/journey/manage/components/overview/JourneyOverview.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Journey Overview
//
// Responsibilities:
// - retrieve one journey through the existing journey detail query hook;
// - coordinate loading, error and success states;
// - compose the journey summary, route map and waypoint list;
// - expose journey editing and refresh actions.
//
// Architecture:
// - API communication remains inside the query hook;
// - presentation remains inside the overview components;
// - journey editing delegates to the existing Journey Editor workflow;
// - navigation uses canonical authenticated route builders;
// - no duplicated query or journey model definitions.
//
// -----------------------------------------------------------------------------

import {
  Activity,
  Pencil,
  RefreshCw,
  Route,
} from 'lucide-react';

import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui';

import { AUTHENTICATED_ROUTES } from '@/foundation/routing';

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
  const router = useRouter();

  const {
    journey,
    isLoading,
    isError,
    error,
    refetch,
  } = useProviderJourneyDetails(journeyPublicId);

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  const handleEditJourney = () => {
    router.push(
      AUTHENTICATED_ROUTES.JOURNEY_CREATE(journeyPublicId),
    );
  };

  const handleRefresh = () => {
    void refetch();
  };

  // ---------------------------------------------------------------------------
  // Loading
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <div className={className}>
        <JourneyOverviewSkeleton />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  if (isError || !journey) {
    return (
      <section
        aria-label="Journey overview"
        className={className}
      >
        <div
          className="
            overflow-hidden
            rounded-2xl
            border border-[var(--border)]
            bg-[var(--surface)]
            shadow-sm
          "
        >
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
              onClick: handleRefresh,
            }}
          />
        </div>
      </section>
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

        {/* ----------------------------------------------------------------- */}
        {/* Overview introduction and management actions                     */}
        {/* ----------------------------------------------------------------- */}

        <div
          className="
            relative
            overflow-hidden
            rounded-2xl
            border border-[var(--border)]
            bg-[var(--surface)]
            px-5 py-5
            shadow-sm
            sm:px-6
          "
        >
          {/* Decorative brand surface */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              -right-12 -top-16
              h-40 w-40
              rounded-full
              bg-[var(--brand-soft)]
              opacity-70
              blur-2xl
            "
          />

          <div
            className="
              relative
              flex flex-col gap-4
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            {/* Overview identity */}

            <div className="flex min-w-0 items-start gap-3">
              <div
                className="
                  flex size-11 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-[var(--brand)]/10
                  bg-[var(--brand-soft)]
                  text-[var(--brand)]
                "
              >
                <Route
                  size={21}
                  strokeWidth={2}
                />
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Activity
                    size={14}
                    className="text-[var(--brand)]"
                  />

                  <p
                    className="
                      text-xs font-semibold uppercase
                      tracking-[0.12em]
                      text-[var(--brand)]
                    "
                  >
                    Journey overview
                  </p>
                </div>

                <p
                  className="
                    mt-1
                    text-sm
                    leading-relaxed
                    text-[var(--foreground-secondary)]
                  "
                >
                  A complete snapshot of your journey, route and scheduled stops.
                </p>
              </div>
            </div>

            {/* Management actions */}

            <div
              className="
                flex flex-col gap-2
                sm:flex-row
                sm:items-center
              "
            >
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className="
                  h-9 shrink-0 gap-2
                  border-[var(--border)]
                  bg-[var(--surface)]
                  text-[var(--foreground)]
                  transition-colors
                  hover:border-[var(--brand)]
                  hover:bg-[var(--brand-soft)]
                  hover:text-[var(--brand)]
                "
              >
                <RefreshCw size={14} />
                Refresh overview
              </Button>

              <Button
                type="button"
                size="sm"
                onClick={handleEditJourney}
                className="
                  h-9 shrink-0 gap-2
                  bg-[var(--brand)]
                  text-[var(--brand-foreground)]
                  shadow-sm
                  transition-colors
                  hover:bg-[var(--brand-hover)]
                "
              >
                <Pencil size={14} />
                Edit Journey
              </Button>
            </div>
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Journey summary                                                   */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-3">
          <div className="flex items-center gap-2 px-0.5">
            <div
              className="
                h-5 w-1
                rounded-full
                bg-[var(--brand)]
              "
            />

            <h2
              className="
                text-sm font-semibold
                tracking-tight
                text-[var(--foreground)]
              "
            >
              Journey at a glance
            </h2>
          </div>

          <JourneySummaryGrid journey={journey} />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Geographic route                                                  */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-3">
          <div className="flex items-center gap-2 px-0.5">
            <div
              className="
                h-5 w-1
                rounded-full
                bg-[var(--brand)]
              "
            />

            <h2
              className="
                text-sm font-semibold
                tracking-tight
                text-[var(--foreground)]
              "
            >
              Journey route
            </h2>
          </div>

          <JourneyRouteMap route={journey.route} />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Intermediate stops                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-3">
          <div className="flex items-center gap-2 px-0.5">
            <div
              className="
                h-5 w-1
                rounded-full
                bg-[var(--brand)]
              "
            />

            <h2
              className="
                text-sm font-semibold
                tracking-tight
                text-[var(--foreground)]
              "
            >
              Route stops
            </h2>
          </div>

          <JourneyWaypointList
            waypoints={journey.route?.waypoints ?? []}
          />
        </div>

      </div>
    </section>
  );
}

export default JourneyOverview;
