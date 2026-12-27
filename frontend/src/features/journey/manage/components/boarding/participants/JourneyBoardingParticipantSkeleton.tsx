
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Participant Skeleton
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - provide a participant-card loading placeholder;
// - preserve the participant list layout while data loads;
// - support reduced-motion preferences.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingParticipantSkeletonProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {}

// =============================================================================
// Skeleton Block
// =============================================================================

interface SkeletonBlockProps {
  readonly className?: string;
}

function SkeletonBlock({
  className,
}: SkeletonBlockProps) {
  return (
    <div
      aria-hidden="true"
      className={[
        'animate-pulse rounded-md bg-[var(--muted)]',
        'motion-reduce:animate-none',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    />
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingParticipantSkeleton({
  className,
  ...containerProps
}: JourneyBoardingParticipantSkeletonProps) {
  return (
    <div
      {...containerProps}
      aria-hidden="true"
      className={[
        'rounded-xl border border-[var(--border)] bg-[var(--card)] p-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          <SkeletonBlock className="h-4 w-48 max-w-full" />
          <SkeletonBlock className="h-3 w-32 max-w-full" />
        </div>

        <SkeletonBlock className="h-6 w-20 shrink-0 rounded-full" />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-4 sm:grid-cols-2">
        <div className="space-y-2">
          <SkeletonBlock className="h-3 w-20" />
          <SkeletonBlock className="h-4 w-36 max-w-full" />
        </div>

        <div className="space-y-2">
          <SkeletonBlock className="h-3 w-20" />
          <SkeletonBlock className="h-4 w-36 max-w-full" />
        </div>
      </div>
    </div>
  );
}

export default JourneyBoardingParticipantSkeleton;
