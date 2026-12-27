
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Summary Grid
// -----------------------------------------------------------------------------

import type {
  ProviderJourneyDetail,
} from '../../models/provider-journey-detail.model';

import { cn } from '@/foundation/utils/cn';

import { JourneyRouteCard } from './JourneyRouteCard';
import { JourneyScheduleCard } from './JourneyScheduleCard';
import { JourneyCapacityCard } from './JourneyCapacityCard';
import { JourneyPricingCard } from './JourneyPricingCard';
import { JourneyVehicleCard } from './JourneyVehicleCard';
import { JourneyPreferencesCard } from './JourneyPreferencesCard';

interface JourneySummaryGridProps {
  readonly journey: ProviderJourneyDetail;
  readonly className?: string;
}

export function JourneySummaryGrid({
  journey,
  className,
}: JourneySummaryGridProps) {
  return (
    <section
      aria-label="Journey summary"
      className={cn(
        'grid grid-cols-1 gap-4',
        'md:grid-cols-2',
        'xl:grid-cols-3',
        className,
      )}
    >
      <JourneyRouteCard route={journey.route} />

      <JourneyScheduleCard schedule={journey.schedule} />

      <JourneyCapacityCard capacity={journey.capacity} />

      <JourneyPricingCard pricing={journey.pricing} />

      <JourneyVehicleCard vehicle={journey.vehicle} />

      <JourneyPreferencesCard preferences={journey.preferences} />
    </section>
  );
}

export default JourneySummaryGrid;
