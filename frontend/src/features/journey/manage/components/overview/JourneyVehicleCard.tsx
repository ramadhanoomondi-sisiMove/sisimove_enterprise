
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Vehicle Card
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display the vehicle assigned to a journey;
// - display available vehicle identification details;
// - display the vehicle image when an asset URL is available;
// - handle journeys without vehicle information.
//
// This component is presentation-only.
// -----------------------------------------------------------------------------

import Image from 'next/image';

import type { ProviderJourneyDetailVehicle } from '../../models/provider-journey-detail.model';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

interface JourneyVehicleCardProps {
  readonly vehicle: ProviderJourneyDetailVehicle | null;
  readonly className?: string;
}

export function JourneyVehicleCard({
  vehicle,
  className,
}: JourneyVehicleCardProps) {
  if (!vehicle) {
    return (
      <Card
        variant="outlined"
        padding="md"
        className={className}
      >
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey vehicle
          </h3>
          <p className="text-sm text-[var(--foreground-muted)]">
            No vehicle information is available for this journey.
          </p>
        </div>
      </Card>
    );
  }

  const vehicleName = [vehicle.make, vehicle.model]
    .filter(Boolean)
    .join(' ');

  const imageUrl = vehicle.asset?.url;

  return (
    <Card
      variant="outlined"
      padding="md"
      className={className}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey vehicle
          </h3>
          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Vehicle assigned to this journey.
          </p>
        </div>

        {imageUrl ? (
          <div className="relative h-44 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--background-subtle)]">
            <Image
              src={imageUrl}
              alt={vehicleName || 'Journey vehicle'}
              fill
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="space-y-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Vehicle
            </p>
            <p className="mt-1 text-base font-semibold text-[var(--foreground)]">
              {vehicleName || 'Vehicle details unavailable'}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3">
            <div className="min-w-0">
              <dt className="text-xs text-[var(--foreground-muted)]">
                Year
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--foreground-secondary)]">
                {vehicle.year ?? 'Not specified'}
              </dd>
            </div>

            <div className="min-w-0">
              <dt className="text-xs text-[var(--foreground-muted)]">
                Colour
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--foreground-secondary)]">
                {vehicle.color || 'Not specified'}
              </dd>
            </div>

            <div className="col-span-2 min-w-0">
              <dt className="text-xs text-[var(--foreground-muted)]">
                Registration
              </dt>
              <dd
                className={cn(
                  'mt-1 break-words text-sm font-semibold text-[var(--foreground)]'
                )}
              >
                {vehicle.registration || 'Not specified'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Card>
  );
}

export default JourneyVehicleCard;
