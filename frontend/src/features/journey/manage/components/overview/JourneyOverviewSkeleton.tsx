
/**
 * -----------------------------------------------------------------------------
 * sisiMove — Journey Overview Skeleton
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - provide a loading representation of the journey overview;
 * - preserve the responsive summary grid layout;
 * - reduce layout shifts when journey details are loading.
 *
 * Architecture:
 * - Presentation-only component.
 * - Reuses the shared Skeleton primitive.
 * - Does not depend on journey data or API contracts.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Skeleton,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface JourneyOverviewSkeletonProps {
  readonly className?: string;
}

// =============================================================================
// Subcomponents
// =============================================================================

function SummaryCardSkeleton() {
  return (
    <div className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="space-y-4">
        <Skeleton className="h-5 w-32" />

        <div className="space-y-3">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        <div className="space-y-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-4 w-2/3" />
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-3">
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyOverviewSkeleton({
  className,
}: JourneyOverviewSkeletonProps) {
  return (
    <section
      aria-label="Loading journey overview"
      aria-busy="true"
      className={className}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <SummaryCardSkeleton key={index} />
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="mb-4 space-y-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-3 w-56 max-w-full" />
        </div>

        <Skeleton className="h-[360px] w-full rounded-lg sm:h-[440px]" />
      </div>
    </section>
  );
}

export default JourneyOverviewSkeleton;
