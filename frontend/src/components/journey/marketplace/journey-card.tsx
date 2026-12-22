
"use client";

// -----------------------------------------------------------------------------
// Path: src/features/journey/components/journey-card.tsx
// -----------------------------------------------------------------------------
// sisiMove — Public Journey Marketplace Card
// -----------------------------------------------------------------------------
//
// Purpose:
//
// Present a published Journey as a clear, trustworthy and actionable
// marketplace listing.
//
// Conversion priorities:
//
// 1. Make the origin and destination immediately recognizable.
// 2. Make departure date and time easy to scan.
// 3. Establish provider trust through the shared JourneyProvider.
// 4. Show the vehicle visually.
// 5. Make the passenger price and available seats prominent.
// 6. Keep booking accessible without competing with the journey information.
//
// Design principles:
//
// - Consumes only the PublicJourney read model.
// - Uses shared Journey presentation components.
// - Uses the shared JourneyProvider for provider identity and Trust.
// - Uses resolved public Asset URLs supplied by the backend.
// - Does not construct Asset URLs.
// - Does not fetch data or perform business operations.
// - Does not own routing, authentication or booking orchestration.
// - Keeps the marketplace composition horizontal.
// - Allows content to shrink without overflowing its columns.
// - Uses the sisiMove design tokens.
// - Maintains a clear visual hierarchy.
// - Respects reduced-motion preferences through CSS transitions.
//
// -----------------------------------------------------------------------------

import Image from "next/image";

import {
  ArrowRight,
  Clock3,
  MapPin,
  UsersRound,
} from "lucide-react";

import { Card } from "@/components/ui";

import type { PublicJourney } from "@/features/journey/models";

import { formatTime } from "@/foundation/formatters";
import { cn } from "@/foundation/utils/cn";

import {
  JourneyActions,
  JourneyCapacitySummary,
  JourneyDate,
  JourneyPrice,
  JourneyProvider,
  JourneyRoute,
  JourneyVehicleSummary,
} from "../shared";

// =============================================================================
// Props
// =============================================================================

export interface JourneyCardProps {
  readonly journey: PublicJourney;

  readonly emphasis?: "compact" | "default";

  readonly className?: string;

  /**
   * Presentation callbacks.
   *
   * The parent owns routing, authentication and booking orchestration.
   */
  readonly onView?: () => void;
  readonly onShare?: () => void;
  readonly onBook?: () => void;

  readonly isBooking?: boolean;

  readonly viewDisabled?: boolean;
  readonly shareDisabled?: boolean;
  readonly bookDisabled?: boolean;

  readonly viewLabel?: string;
  readonly shareLabel?: string;
  readonly bookLabel?: string;
  readonly bookingLabel?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyCard({
  journey,
  emphasis = "compact",
  className,
  onView,
  onShare,
  onBook,
  isBooking = false,
  viewDisabled = false,
  shareDisabled = false,
  bookDisabled = false,
  viewLabel = "View details",
  shareLabel = "Share",
  bookLabel = "Book seat",
  bookingLabel = "Booking…",
}: JourneyCardProps) {
  const isCompact = emphasis === "compact";

  // ---------------------------------------------------------------------------
  // Vehicle presentation
  // ---------------------------------------------------------------------------

  const vehicleImageUrl =
    journey.vehicle.asset?.url?.trim() || null;

  const vehicleLabel =
    [
      journey.vehicle.make,
      journey.vehicle.model,
    ]
      .map((value) => value.trim())
      .filter(Boolean)
      .join(" ") || "Journey vehicle";

  // ---------------------------------------------------------------------------
  // Journey schedule
  // ---------------------------------------------------------------------------

  const departureAt = journey.schedule.departureAt;

  const arrivalAt = journey.schedule.arrivalAt;

  const departureTime = formatTime(departureAt);

  const arrivalTime =
    arrivalAt !== null
      ? formatTime(arrivalAt)
      : null;

  // ---------------------------------------------------------------------------
  // Route
  // ---------------------------------------------------------------------------

  const originName = journey.route.origin.name;

  const destinationName = journey.route.destination.name;

  const waypointCount = journey.route.waypoints.length;

  // ---------------------------------------------------------------------------
  // Availability
  // ---------------------------------------------------------------------------

  const availableSeats = journey.capacity.availableSeats;

  const hasAvailableSeats = availableSeats > 0;

  const availabilityLabel =
    availableSeats === 1
      ? "1 seat available"
      : `${availableSeats} seats available`;

  // ---------------------------------------------------------------------------
  // Layout sizing
  // ---------------------------------------------------------------------------

  const sectionPadding = isCompact
    ? "p-[clamp(0.45rem,1.1vw,0.9rem)]"
    : "p-[clamp(0.65rem,1.35vw,1.15rem)]";

  const sectionLabelClass = cn(
    "mb-2",
    "flex min-w-0 items-center gap-1.5",
    "text-[0.65rem]",
    "font-semibold",
    "uppercase",
    "tracking-[0.08em]",
    "leading-none",
    "text-[var(--foreground-muted)]",
  );

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card
      padding="none"
      className={cn(
        "group",
        "w-full",
        "min-w-0",
        "overflow-hidden",
        "rounded-xl",
        "border border-[var(--border)]",
        "bg-[var(--surface)]",
        "shadow-[var(--shadow-sm)]",
        "transition-[border-color,box-shadow,transform]",
        "duration-200",
        "hover:-translate-y-0.5",
        "hover:border-[var(--border-strong)]",
        "hover:shadow-[var(--shadow-md)]",
        className,
      )}
    >
      <article
        aria-label={`Journey from ${originName} to ${destinationName}`}
        className="min-w-0"
      >
        {/* =================================================================
            MAIN MARKETPLACE CONTENT
            ================================================================= */}

        <div
          className={cn(
            "grid",
            "w-full",
            "min-w-0",
            "grid-cols-[minmax(0,0.9fr)_minmax(0,1.55fr)_minmax(0,1.55fr)_minmax(0,1.05fr)]",
            "divide-x divide-[var(--border-subtle)]",
          )}
        >
          {/* ===============================================================
              DEPARTURE
              =============================================================== */}

          <section
            aria-label="Departure schedule"
            className={cn(
              "flex min-w-0 items-center",
              sectionPadding,
            )}
          >
            <div className="w-full min-w-0 text-center">
              <div className={sectionLabelClass}>
                <Clock3
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--brand)]"
                />

                <span className="truncate">
                  Departure
                </span>
              </div>

              <JourneyDate
                schedule={journey.schedule}
                className="mx-auto w-full"
              />

              <time
                dateTime={departureAt}
                className={cn(
                  "mt-2 block",
                  "truncate",
                  "text-[clamp(0.8rem,1.25vw,1.15rem)]",
                  "font-bold",
                  "leading-tight",
                  "tracking-tight",
                  "text-[var(--foreground)]",
                )}
              >
                {departureTime}
              </time>

              {arrivalAt !== null && arrivalTime ? (
                <div className="mt-1 flex min-w-0 items-center justify-center gap-1">
                  <ArrowRight
                    aria-hidden="true"
                    className="size-3 shrink-0 text-[var(--foreground-subtle)]"
                  />

                  <time
                    dateTime={arrivalAt}
                    className="truncate text-xs font-medium text-[var(--foreground-secondary)]"
                  >
                    {arrivalTime}
                  </time>
                </div>
              ) : null}

              <span
                className={cn(
                  "mt-2 block",
                  "truncate",
                  "text-[0.6rem]",
                  "font-medium",
                  "text-[var(--foreground-muted)]",
                )}
              >
                {journey.schedule.timezone}
              </span>
            </div>
          </section>

          {/* ===============================================================
              ROUTE AND PROVIDER
              =============================================================== */}

          <section
            aria-label="Journey route and provider"
            className={cn(
              "flex min-w-0 items-center",
              sectionPadding,
            )}
          >
            <div className="w-full min-w-0">
              <div className={sectionLabelClass}>
                <MapPin
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--brand)]"
                />

                <span>Journey route</span>
              </div>

              <div className="mx-auto w-full min-w-0">
                <JourneyRoute
                  route={journey.route}
                  showWaypoints={false}
                />
              </div>

              <div
                className={cn(
                  "mt-3",
                  "border-t border-[var(--border-subtle)]",
                  "pt-3",
                )}
              >
                <JourneyProvider
                  provider={journey.provider}
                  emphasis="compact"
                  showBadges
                  showStatistics
                />
              </div>

              {waypointCount > 0 ? (
                <p
                  className={cn(
                    "mt-2",
                    "text-center",
                    "text-[0.65rem]",
                    "font-medium",
                    "text-[var(--foreground-muted)]",
                  )}
                >
                  {waypointCount}{" "}
                  {waypointCount === 1
                    ? "intermediate stop"
                    : "intermediate stops"}
                </p>
              ) : null}
            </div>
          </section>

          {/* ===============================================================
              VEHICLE
              =============================================================== */}

          <section
            aria-label="Journey vehicle"
            className={cn(
              "min-w-0",
              sectionPadding,
            )}
          >
            <div className="flex min-w-0 flex-col">
              <div
                className={cn(
                  "relative",
                  "aspect-[16/9]",
                  "w-full",
                  "min-w-0",
                  "overflow-hidden",
                  "rounded-lg",
                  "border border-[var(--border)]",
                  "bg-[var(--background-subtle)]",
                )}
              >
                {vehicleImageUrl ? (
                  <Image
                    src={vehicleImageUrl}
                    alt={vehicleLabel}
                    fill
                    sizes="(max-width: 640px) 35vw, (max-width: 1024px) 320px, 420px"
                    unoptimized
                    className={cn(
                      "object-cover",
                      "transition-transform duration-300",
                      "group-hover:scale-[1.02]",
                    )}
                  />
                ) : (
                  <div
                    className={cn(
                      "flex size-full",
                      "items-center justify-center",
                      "bg-[var(--brand-soft)]",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="text-3xl"
                    >
                      🚙
                    </span>

                    <span className="sr-only">
                      No vehicle photo available
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-3 min-w-0">
                <JourneyVehicleSummary
                  vehicle={journey.vehicle}
                />
              </div>
            </div>
          </section>

          {/* ===============================================================
              PRICE AND CAPACITY
              =============================================================== */}

          <section
            aria-label="Journey price and availability"
            className={cn(
              "flex min-w-0 items-center",
              sectionPadding,
            )}
          >
            <div className="w-full min-w-0">
              <div className={sectionLabelClass}>
                <UsersRound
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--brand)]"
                />

                <span>Price</span>
              </div>

              <div className="min-w-0 max-w-full">
                <JourneyPrice
                  pricing={journey.pricing}
                  bookingCommission={journey.bookingCommission}
                  className="min-w-0 max-w-full"
                />
              </div>

              <div
                className={cn(
                  "mt-4",
                  "rounded-lg",
                  "border border-[var(--border-subtle)]",
                  "bg-[var(--background-subtle)]",
                  "p-2.5",
                )}
              >
                <div
                  className={cn(
                    "flex min-w-0 items-center gap-1.5",
                    "text-xs font-semibold",
                    hasAvailableSeats
                      ? "text-[var(--success)]"
                      : "text-[var(--danger)]",
                  )}
                >
                  <UsersRound
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                  />

                  <span className="min-w-0 truncate">
                    {availabilityLabel}
                  </span>
                </div>

                <JourneyCapacitySummary
                  capacity={journey.capacity}
                  className="mt-2 gap-x-2"
                />
              </div>
            </div>
          </section>
        </div>

        {/* =================================================================
            CONVERSION FOOTER
            ================================================================= */}

        <footer
          className={cn(
            "flex min-w-0 items-center justify-between",
            "gap-3",
            "border-t border-[var(--border)]",
            "bg-[var(--background-brand)]",
            "px-3 py-2.5",
            isCompact && "py-2",
          )}
        >
          {/* Route reminder */}

          <div className="flex min-w-0 flex-1 items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-[var(--success)]"
            />

            <span
              className={cn(
                "min-w-0 truncate",
                "text-xs font-semibold",
                "text-[var(--foreground-secondary)]",
              )}
            >
              {originName}
            </span>

            <ArrowRight
              aria-hidden="true"
              className="size-3.5 shrink-0 text-[var(--foreground-subtle)]"
            />

            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-[var(--danger)]"
            />

            <span
              className={cn(
                "min-w-0 truncate",
                "text-xs font-semibold",
                "text-[var(--foreground-secondary)]",
              )}
            >
              {destinationName}
            </span>
          </div>

          {/* Journey actions */}

          <div className="min-w-0 shrink-0">
            <JourneyActions
              onView={onView}
              onShare={onShare}
              onBook={onBook}
              isBooking={isBooking}
              viewDisabled={viewDisabled}
              shareDisabled={shareDisabled}
              bookDisabled={bookDisabled || !hasAvailableSeats}
              emphasis="compact"
              viewLabel={viewLabel}
              shareLabel={shareLabel}
              bookLabel={bookLabel}
              bookingLabel={bookingLabel}
              className="pt-0"
            />
          </div>
        </footer>
      </article>
    </Card>
  );
}

export default JourneyCard;
