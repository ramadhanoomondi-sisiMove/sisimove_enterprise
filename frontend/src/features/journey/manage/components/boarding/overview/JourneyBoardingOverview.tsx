//features/journey/manage/components/boarding/operations/JourneyBoardingOverview.tsx

// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Overview
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - compose the boarding overview sections;
// - display boarding identity and lifecycle status;
// - display lifecycle progress;
// - display participant and event summary.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBoarding,
} from '../../../models/provider-journey-boarding.model';

import type {
  ProviderJourneyBoardingOperationsSummary,
} from '../../../models/provider-journey-boarding-operations.model';

import {
  JourneyBoardingHeader,
} from './JourneyBoardingHeader';

import {
  JourneyBoardingProgress,
} from './JourneyBoardingProgress';

import {
  JourneyBoardingSummary,
} from './JourneyBoardingSummary';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingOverviewProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly boarding: ProviderJourneyBoarding;
  readonly summary: ProviderJourneyBoardingOperationsSummary;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingOverview({
  boarding,
  summary,
  className,
  ...sectionProps
}: JourneyBoardingOverviewProps) {
  return (
    <section
      {...sectionProps}
      className={[
        'w-full space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <JourneyBoardingHeader
        boarding={boarding}
      />

      <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 sm:p-5">
        <JourneyBoardingProgress
          status={boarding.status}
        />
      </div>

      <JourneyBoardingSummary
        summary={summary}
      />
    </section>
  );
}

export default JourneyBoardingOverview;
