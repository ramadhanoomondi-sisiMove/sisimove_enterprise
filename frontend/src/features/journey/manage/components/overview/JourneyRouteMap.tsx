
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Route Map
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - display journey origin and destination;
// - display intermediate waypoints in sequence order;
// - connect all valid locations with a route line;
// - show location details when a marker is selected.
//
// Mapping:
// - Leaflet
// - OpenStreetMap
//
// Note:
// The connecting line represents coordinate order. It is not a road-routing
// calculation or verified driving route.
// -----------------------------------------------------------------------------

import {
  useEffect,
  useMemo,
  useRef,
} from 'react';

import type * as Leaflet from 'leaflet';

import type {
  ProviderJourneyDetailRoute,
} from '../../models/provider-journey-detail.model';

import { Card } from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

interface JourneyRouteMapProps {
  readonly route: ProviderJourneyDetailRoute | null;
  readonly className?: string;
}

interface RouteLocation {
  readonly id: string;
  readonly name: string;
  readonly latitude: number;
  readonly longitude: number;
  readonly role: 'origin' | 'waypoint' | 'destination';
  readonly sequence: number;
}

const MARKER_COLORS = {
  origin: '#16a34a',
  waypoint: '#2563eb',
  destination: '#dc2626',
} as const;

function isValidCoordinate(
  latitude: number,
  longitude: number,
): boolean {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
}

function createRouteLocations(
  route: ProviderJourneyDetailRoute,
): RouteLocation[] {
  const waypoints = [...route.waypoints]
    .sort((a, b) => a.sequence - b.sequence);

  return [
    {
      id: 'origin',
      name: route.origin.name,
      latitude: route.origin.latitude,
      longitude: route.origin.longitude,
      role: 'origin',
      sequence: 0,
    },
    ...waypoints.map((waypoint) => ({
      id: waypoint.publicId,
      name: waypoint.name,
      latitude: waypoint.latitude,
      longitude: waypoint.longitude,
      role: 'waypoint' as const,
      sequence: waypoint.sequence,
    })),
    {
      id: 'destination',
      name: route.destination.name,
      latitude: route.destination.latitude,
      longitude: route.destination.longitude,
      role: 'destination',
      sequence: Number.MAX_SAFE_INTEGER,
    },
  ];
}

function createMarkerIcon(
  leaflet: typeof Leaflet,
  role: RouteLocation['role'],
): Leaflet.DivIcon {
  return leaflet.divIcon({
    className: '',
    html: `
      <div style="
        width: 18px;
        height: 18px;
        border: 3px solid white;
        border-radius: 50%;
        background: ${MARKER_COLORS[role]};
        box-shadow: 0 1px 5px rgba(0, 0, 0, 0.35);
      "></div>
    `,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
}

function createPopupContent(
  document: Document,
  location: RouteLocation,
): HTMLElement {
  const container = document.createElement('div');

  const name = document.createElement('strong');
  name.textContent = location.name;

  const role = document.createElement('p');
  role.textContent = location.role;

  const coordinates = document.createElement('p');
  coordinates.textContent =
    `${location.latitude}, ${location.longitude}`;

  container.append(name, role, coordinates);

  return container;
}

export function JourneyRouteMap({
  route,
  className,
}: JourneyRouteMapProps) {
  const mapElementRef = useRef<HTMLDivElement | null>(null);

  const locations = useMemo(
    () => (route ? createRouteLocations(route) : []),
    [route],
  );

  const validLocations = useMemo(
    () =>
      locations.filter((location) =>
        isValidCoordinate(
          location.latitude,
          location.longitude,
        ),
      ),
    [locations],
  );

  useEffect(() => {
    const element = mapElementRef.current;

    if (!element || validLocations.length < 2) {
      return;
    }

    let disposed = false;
    let map: Leaflet.Map | null = null;

    async function initializeMap() {
      try {
        const leaflet = await import('leaflet');

        if (disposed || !mapElementRef.current) {
          return;
        }

        const positions = validLocations.map(
          (location) =>
            leaflet.latLng(
              location.latitude,
              location.longitude,
            ),
        );

        map = leaflet.map(mapElementRef.current, {
          scrollWheelZoom: true,
          zoomControl: true,
        });

        leaflet
          .tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
              attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
              maxZoom: 19,
            },
          )
          .addTo(map);

        leaflet
          .polyline(positions, {
            color: '#2563eb',
            weight: 4,
            opacity: 0.8,
          })
          .addTo(map);

        validLocations.forEach((location) => {
          leaflet
            .marker(
              [location.latitude, location.longitude],
              {
                icon: createMarkerIcon(leaflet, location.role),
              },
            )
            .bindPopup(
              createPopupContent(document, location),
            )
            .addTo(map!);
        });

        map.fitBounds(
          leaflet.latLngBounds(positions),
          {
            padding: [36, 36],
            maxZoom: 13,
          },
        );

        map.invalidateSize();
      } catch (error) {
        if (!disposed) {
          console.error(
            'Failed to initialize journey route map:',
            error,
          );
        }
      }
    }

    void initializeMap();

    return () => {
      disposed = true;

      if (map) {
        map.remove();
        map = null;
      }
    };
  }, [validLocations]);

  return (
    <Card
      variant="outlined"
      padding="md"
      className={cn(className)}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Journey route map
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Origin, destination and intermediate stops.
          </p>
        </div>

        {!route ? (
          <div className="flex min-h-48 items-center justify-center rounded-lg bg-[var(--background-subtle)] p-6 text-center">
            <p className="text-sm text-[var(--foreground-muted)]">
              No route information is available for this journey.
            </p>
          </div>
        ) : validLocations.length < 2 ? (
          <div className="flex min-h-48 items-center justify-center rounded-lg bg-[var(--background-subtle)] p-6 text-center">
            <p className="text-sm text-[var(--foreground-muted)]">
              There are not enough valid location coordinates to display this route.
            </p>
          </div>
        ) : (
          <>
            <div
              ref={mapElementRef}
              className="relative z-0 h-[360px] w-full overflow-hidden rounded-lg sm:h-[440px]"
              aria-label="Interactive journey route map"
            />

            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--foreground-secondary)]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-600" />
                Origin
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                Waypoint
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                Destination
              </span>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

export default JourneyRouteMap;
