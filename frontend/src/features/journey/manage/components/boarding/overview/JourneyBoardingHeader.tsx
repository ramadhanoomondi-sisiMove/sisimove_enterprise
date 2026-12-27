
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Header
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - identify the boarding section;
// - display the boarding aggregate public identifier;
// - display the current boarding lifecycle status.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBoarding,
} from '../../../models/provider-journey-boarding.model';

import {
  JourneyBoardingStatus,
} from './JourneyBoardingStatus';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly boarding: ProviderJourneyBoarding;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingHeader({
  boarding,
  className,
  ...headerProps
}: JourneyBoardingHeaderProps) {
  return (
    <header
      {...headerProps}
      className={[
        'flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="min-w-0">
        <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
          Journey boarding
        </h2>

        <p className="mt-1 text-sm text-[var(--muted-foreground)]">
          Manage participants and monitor boarding activity.
        </p>

        <p className="mt-2 break-all font-mono text-xs text-[var(--muted-foreground)]">
          Boarding ID: {boarding.publicId}
        </p>
      </div>

      <div className="flex shrink-0 items-center">
        <JourneyBoardingStatus status={boarding.status} />
      </div>
    </header>
  );
}

export default JourneyBoardingHeader;
