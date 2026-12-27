
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Configuration Section
// -----------------------------------------------------------------------------
//
// Authenticated presentation of the Journey configuration.
//
// Responsibilities:
// - present the configured Journey route;
// - present the Journey travel schedule;
// - present passenger capacity;
// - present Journey pricing;
// - present vehicle information;
// - present Journey preferences;
// - present Journey-associated assets.
//
// Non-responsibilities:
// - fetching Journey data;
// - resolving arbitrary Asset URLs;
// - creating or modifying Journey configuration;
// - recalculating capacity or pricing;
// - recreating backend configuration rules.
//
// The backend-provided MyJourney projection is authoritative.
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

import {
  JourneyTravelWindow,
  JourneyCapacity,
  JourneyPricing,
  JourneyVehicle,
  JourneyPreferences,
  JourneyAssets,
} from '../index';

// -----------------------------------------------------------------------------
// Shared Journey Presentation
// -----------------------------------------------------------------------------

import { JourneyRoute } from '@/components/journey/shared';

// =============================================================================
// Props
// =============================================================================

export interface JourneyConfigurationSectionProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly journey: MyJourney;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyConfigurationSection({
  journey,
  className,
  ...props
}: JourneyConfigurationSectionProps) {
  const {
    route,
    schedule,
    vehicle,
    capacity,
    pricing,
    preferences,
    assets,
  } = journey;

  const hasConfiguration =
    route !== null ||
    schedule !== null ||
    vehicle !== null ||
    capacity !== null ||
    pricing !== null ||
    preferences !== null ||
    assets.length > 0;

  if (!hasConfiguration) {
    return (
      <section
        {...props}
        aria-label="Journey configuration"
        className={cn(
          'rounded-[var(--radius-xl)]',
          'border border-[var(--border)]',
          'bg-[var(--surface)]',
          'p-5',
          className,
        )}
      >
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Journey configuration
        </h2>

        <p className="mt-2 text-sm text-[var(--foreground-muted)]">
          Journey configuration has not been added yet.
        </p>
      </section>
    );
  }

  return (
    <section
      {...props}
      aria-label="Journey configuration"
      className={cn(
        'min-w-0',
        'space-y-5',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Section Heading                                                     */}
      {/* ------------------------------------------------------------------- */}

      <header>
        <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
          Journey configuration
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Review the route, travel arrangements, vehicle and published
          Journey details.
        </p>
      </header>

      {/* ------------------------------------------------------------------- */}
      {/* Route                                                               */}
      {/* ------------------------------------------------------------------- */}

      {route !== null && (
        <JourneyRoute route={route} />
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Schedule                                                            */}
      {/* ------------------------------------------------------------------- */}

      {schedule !== null && (
        <JourneyTravelWindow schedule={schedule} />
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Capacity                                                            */}
      {/* ------------------------------------------------------------------- */}

      {capacity !== null && (
        <JourneyCapacity capacity={capacity} />
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Pricing                                                             */}
      {/* ------------------------------------------------------------------- */}

      {pricing !== null && (
        <JourneyPricing pricing={pricing} />
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Vehicle                                                             */}
      {/* ------------------------------------------------------------------- */}

      {vehicle !== null && (
        <JourneyVehicle
          vehicle={vehicle}
          assets={assets}
        />
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Preferences                                                         */}
      {/* ------------------------------------------------------------------- */}

      {preferences !== null && (
        <JourneyPreferences preferences={preferences} />
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Journey Assets                                                      */}
      {/* ------------------------------------------------------------------- */}

      {assets.length > 0 && (
        <JourneyAssets assets={assets} />
      )}
    </section>
  );
}

export default JourneyConfigurationSection;
