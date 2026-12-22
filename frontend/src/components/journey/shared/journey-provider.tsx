
"use client";

// -----------------------------------------------------------------------------
// Path: src/features/journey/components/shared/journey-provider.tsx
// -----------------------------------------------------------------------------
// sisiMove — Journey Provider
// -----------------------------------------------------------------------------
//
// Shared public provider identity and Trust presentation.
//
// Responsibilities:
//
// - display the provider's approved public avatar;
// - display the provider's public handle and country;
// - display available public Trust information;
// - display active public Trust badges.
//
// This component is presentation-only.
//
// It does not:
// - fetch provider information;
// - resolve Asset URLs;
// - perform Trust queries;
// - own provider or Journey business rules.
//
// Publication invariant:
//
// A provider cannot publish a Journey without an approved profile photo.
// The Journey public read model must therefore supply a non-null avatar.
//
// -----------------------------------------------------------------------------

import Image from "next/image";

import { Route, ShieldCheck, Star } from "lucide-react";

import { Avatar } from "@/components/ui";

import type { PublicJourney } from "@/features/journey/models";

import { cn } from "@/foundation/utils/cn";

// =============================================================================
// Props
// =============================================================================

export interface JourneyProviderProps {
  /**
   * Public provider projection belonging to the Journey.
   */
  readonly provider: PublicJourney["provider"];

  /**
   * Presentation density.
   */
  readonly emphasis?: "compact" | "default";

  /**
   * Optional additional CSS classes.
   */
  readonly className?: string;

  /**
   * Whether active public Trust badges should be displayed.
   */
  readonly showBadges?: boolean;

  /**
   * Whether public Trust statistics should be displayed.
   */
  readonly showStatistics?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyProvider({
  provider,
  emphasis = "default",
  className,
  showBadges = true,
  showStatistics = true,
}: JourneyProviderProps) {
  const isCompact = emphasis === "compact";

  const { traveller, trust } = provider;

  // ---------------------------------------------------------------------------
  // Traveller Identity
  // ---------------------------------------------------------------------------

  const rawHandle = traveller.handle.trim();

  const handle = rawHandle
    ? rawHandle.startsWith("@")
      ? rawHandle
      : `@${rawHandle}`
    : "@traveller";

  const countryCode = traveller.countryCode.trim();

  // ---------------------------------------------------------------------------
  // Approved Avatar
  // ---------------------------------------------------------------------------
  //
  // The underlying PublicTraveller model allows a nullable avatar.
  //
  // The Journey provider projection must enforce the publication invariant
  // and expose a non-null avatar. This guard protects the presentation
  // boundary against malformed or outdated data.
  // ---------------------------------------------------------------------------

  const avatarUrl = traveller.avatar?.url?.trim() ?? "";

  if (!avatarUrl) {
    throw new Error(
      "Invalid public Journey provider: an approved profile photo is required.",
    );
  }

  // ---------------------------------------------------------------------------
  // Trust Projection
  // ---------------------------------------------------------------------------

  const verificationLevel = trust?.verificationLevel ?? "NONE";

  const ratingAverage = trust?.ratingAverage ?? 0;

  const ratingCount = trust?.ratingCount ?? 0;

  const completedJourneys = trust?.completedJourneys ?? 0;

  const badges = trust?.badges ?? [];

  const hasRating =
    Number.isFinite(ratingAverage) &&
    ratingAverage > 0 &&
    ratingCount > 0;

  const hasVerification = verificationLevel !== "NONE";

  const hasCompletedJourneys =
    Number.isFinite(completedJourneys) &&
    completedJourneys > 0;

  const formattedRating = hasRating
    ? ratingAverage.toFixed(1)
    : null;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label={`Journey provider ${handle}`}
      className={cn(
        "flex min-w-0 flex-col",
        isCompact
          ? "gap-[clamp(0.2rem,0.45vw,0.4rem)]"
          : "gap-2",
        className,
      )}
    >
      {/* ---------------------------------------------------------------------
          Provider Identity
          --------------------------------------------------------------------- */}

      <div
        className={cn(
          "flex min-w-0 items-center",
          isCompact
            ? "gap-[clamp(0.2rem,0.55vw,0.5rem)]"
            : "gap-3",
        )}
      >
        <Avatar
          src={avatarUrl}
          alt={
            traveller.avatar?.alt?.trim() ||
            `${handle} profile photo`
          }
          fallback={rawHandle || "T"}
          size={isCompact ? "sm" : "md"}
          className={cn(
            "shrink-0 border border-[var(--border)]",
            "shadow-[var(--shadow-sm)]",
            isCompact &&
              "h-[clamp(1.15rem,2.4vw,2rem)] w-[clamp(1.15rem,2.4vw,2rem)]",
          )}
        />

        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex min-w-0 items-center gap-1">
            <span
              className={cn(
                "min-w-0 truncate font-bold leading-tight",
                "text-[var(--brand)]",
                isCompact
                  ? "text-[clamp(0.4rem,0.8vw,0.76rem)]"
                  : "text-sm",
              )}
            >
              {handle}
            </span>

            {hasVerification ? (
              <span
                title={`Verification: ${verificationLevel}`}
                aria-label={`Verification: ${verificationLevel}`}
                className="shrink-0 text-[var(--brand)]"
              >
                <ShieldCheck
                  aria-hidden="true"
                  className={
                    isCompact
                      ? "size-[clamp(0.45rem,0.8vw,0.75rem)]"
                      : "size-4"
                  }
                />
              </span>
            ) : null}
          </div>

          {countryCode ? (
            <span
              className={cn(
                "font-semibold uppercase leading-none",
                "tracking-[0.06em]",
                "text-[var(--foreground-muted)]",
                isCompact
                  ? "text-[clamp(0.28rem,0.5vw,0.5rem)]"
                  : "text-xs",
              )}
            >
              {countryCode}
            </span>
          ) : null}
        </div>
      </div>

      {/* ---------------------------------------------------------------------
          Trust Statistics
          --------------------------------------------------------------------- */}

      {showStatistics && trust ? (
        <div
          className={cn(
            "flex min-w-0 flex-wrap items-center",
            isCompact
              ? "gap-x-[clamp(0.25rem,0.55vw,0.5rem)] gap-y-1"
              : "gap-3",
          )}
        >
          {hasRating && formattedRating ? (
            <div
              className="flex min-w-0 items-center gap-1"
              title={`${formattedRating} average rating from ${ratingCount} ratings`}
            >
              <Star
                aria-hidden="true"
                className={cn(
                  "shrink-0 fill-[var(--warning)] text-[var(--warning)]",
                  isCompact ? "size-3" : "size-4",
                )}
              />

              <span
                className={cn(
                  "font-semibold text-[var(--foreground)]",
                  isCompact
                    ? "text-[clamp(0.3rem,0.55vw,0.52rem)]"
                    : "text-xs",
                )}
              >
                {formattedRating}
              </span>

              <span
                className={cn(
                  "text-[var(--foreground-muted)]",
                  isCompact
                    ? "text-[clamp(0.28rem,0.48vw,0.46rem)]"
                    : "text-xs",
                )}
              >
                ({ratingCount})
              </span>
            </div>
          ) : null}

          {hasCompletedJourneys ? (
            <div
              className="flex min-w-0 items-center gap-1"
              title={`${completedJourneys} completed journeys`}
            >
              <Route
                aria-hidden="true"
                className={cn(
                  "shrink-0 text-[var(--foreground-muted)]",
                  isCompact ? "size-3" : "size-4",
                )}
              />

              <span
                className={cn(
                  "font-medium text-[var(--foreground-secondary)]",
                  isCompact
                    ? "text-[clamp(0.3rem,0.55vw,0.52rem)]"
                    : "text-xs",
                )}
              >
                {completedJourneys} completed
              </span>
            </div>
          ) : null}

          {hasVerification ? (
            <span
              className={cn(
                "font-semibold text-[var(--success)]",
                isCompact
                  ? "text-[clamp(0.28rem,0.5vw,0.48rem)]"
                  : "text-xs",
              )}
            >
              {verificationLevel}
            </span>
          ) : null}
        </div>
      ) : null}

      {/* ---------------------------------------------------------------------
          Public Trust Badges
          --------------------------------------------------------------------- */}

      {showBadges && badges.length > 0 ? (
        <div
          aria-label="Provider Trust badges"
          className={cn(
            "flex min-w-0 flex-wrap items-center",
            isCompact ? "gap-1" : "gap-2",
          )}
        >
          {badges.map((badge) => {
            const badgeAssetUrl = badge.asset?.url?.trim() ?? "";

            const badgeAlt = badge.asset?.alt?.trim() || "";

            return (
              <span
                key={badge.publicId}
                title={badge.description ?? badge.name}
                className={cn(
                  "inline-flex min-w-0 items-center rounded-full",
                  "border border-[var(--border)]",
                  "bg-[var(--background-subtle)]",
                  "font-medium text-[var(--foreground-secondary)]",
                  isCompact
                    ? "gap-1 px-1.5 py-0.5 text-[clamp(0.27rem,0.48vw,0.46rem)]"
                    : "gap-1.5 px-2 py-1 text-xs",
                )}
              >
                {badgeAssetUrl ? (
                  <Image
                    src={badgeAssetUrl}
                    alt={badgeAlt}
                    width={16}
                    height={16}
                    unoptimized
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 rounded-full object-cover",
                      isCompact ? "size-3" : "size-4",
                    )}
                  />
                ) : (
                  <ShieldCheck
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 text-[var(--brand)]",
                      isCompact ? "size-3" : "size-4",
                    )}
                  />
                )}

                <span className="min-w-0 truncate">
                  {badge.name}
                </span>
              </span>
            );
          })}
        </div>
      ) : null}
    </section>
  );
}

export default JourneyProvider;
