'use client';

// -----------------------------------------------------------------------------
// Path: src/features/journey/components/detail/my-journey-detail.tsx
// -----------------------------------------------------------------------------
//
// sisiMove — Authenticated Journey Detail
//
// Responsibilities:
// - compose the authenticated Journey detail sections;
// - present the supplied MyJourney projection;
// - provide the current member public ID to member-facing features;
// - keep Journey configuration and operational information together.
//
// Non-responsibilities:
// - no Journey fetching;
// - no Journey mutations;
// - no lifecycle orchestration;
// - no asset URL construction;
// - no reconstruction of backend aggregates;
// - no authorization or capability inference.
//
// The parent workspace owns the Journey query and refresh lifecycle.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';

import { useCurrentIdentity } from '@/features/identity/hooks/use-current-identity';
import type { MyJourney } from "@/features/journey/models";

import {
  JourneyConfigurationSection,
  JourneyOperationsSection,
  JourneyMessagingSection,
  JourneySupportSection,
} from './sections';

// =============================================================================
// Props
// =============================================================================

export interface MyJourneyDetailProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * Authenticated Journey projection supplied by the workspace query.
   */
  readonly journey: MyJourney;
}

// =============================================================================
// Component
// =============================================================================

export function MyJourneyDetail({
  journey,
  className,
  ...props
}: MyJourneyDetailProps) {
  const identityQuery = useCurrentIdentity();

  const currentMemberPublicId = identityQuery.data?.publicId;

  return (
    <section
      {...props}
      aria-label="Journey details"
      className={cn(
        'min-w-0',
        'w-full',
        'space-y-8',
        className,
      )}
    >
      <header className="space-y-2">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
            Journey details
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Review your Journey configuration, operational progress,
            conversations and support cases.
          </p>
        </div>
      </header>

      <JourneyConfigurationSection journey={journey} />

      <JourneyOperationsSection journey={journey} />

      <JourneyMessagingSection
        journey={journey}
        currentMemberPublicId={currentMemberPublicId}
      />

      <JourneySupportSection
        journey={journey}
        currentMemberPublicId={currentMemberPublicId}
      />
    </section>
  );
}

export default MyJourneyDetail;