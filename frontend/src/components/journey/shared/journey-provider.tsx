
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
  readonly provider: PublicJourney["provider"];
  readonly emphasis?: "compact" | "default";
  readonly className?: string;
  readonly showBadges?: boolean;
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

  const avatarUrl = traveller.avatar?.url?.trim() ?? "";

  if (!avatarUrl) {
    throw new Error(
      "Invalid public Journey provider: an approved profile photo is required.",
    );
  }

  // ---------------------------------------------------------------------------
  // Responsive Avatar Dimensions
  // ---------------------------------------------------------------------------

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
        "gap-2",
        className,
      )}
    >
      {/* ---------------------------------------------------------------------
          Provider Identity
          --------------------------------------------------------------------- */}

      <div
        className={cn(
          "flex min-w-0 items-center",
          isCompact ? "gap-3" : "gap-4",
        )}
      >
<Avatar
  src={avatarUrl}
  alt={
    traveller.avatar?.alt?.trim() ||
    `${handle} profile photo`
  }
  fallback={rawHandle || "T"}
  size="2xl"
  className={cn(
    // Responsive dimensions: approximately 25% of the provider column.
    "!h-auto",
    "!w-[clamp(4rem,25%,6rem)]",
    "aspect-square",

    // Appearance.
    "rounded-full",
    "border-2 border-[var(--border)]",
    "shadow-[var(--shadow-md)]",

    // Never allow flexbox to shrink the avatar.
    "!shrink-0",
  )}
/>

        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex min-w-0 items-center gap-1.5">
            <span
              className={cn(
                "min-w-0 truncate font-bold leading-tight",
                "text-[var(--brand)]",
                isCompact
                  ? "text-[clamp(0.8rem,1.2vw,1rem)]"
                  : "text-base",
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
                  className={isCompact ? "size-4" : "size-5"}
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
                isCompact ? "text-xs" : "text-sm",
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
            isCompact ? "gap-x-3 gap-y-2" : "gap-3",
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
                  isCompact ? "size-3.5" : "size-4",
                )}
              />

              <span
                className="font-semibold text-xs text-[var(--foreground)]"
              >
                {formattedRating}
              </span>

              <span
                className="text-xs text-[var(--foreground-muted)]"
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
                  isCompact ? "size-3.5" : "size-4",
                )}
              />

              <span
                className="font-medium text-xs text-[var(--foreground-secondary)]"
              >
                {completedJourneys} completed
              </span>
            </div>
          ) : null}

          {hasVerification ? (
            <span
              className="font-semibold text-xs text-[var(--success)]"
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
            isCompact ? "gap-1.5" : "gap-2",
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
                    ? "gap-1 px-1.5 py-1 text-[0.65rem]"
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
                    className="size-4 shrink-0 rounded-full object-cover"
                  />
                ) : (
                  <ShieldCheck
                    aria-hidden="true"
                    className="size-4 shrink-0 text-[var(--brand)]"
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
