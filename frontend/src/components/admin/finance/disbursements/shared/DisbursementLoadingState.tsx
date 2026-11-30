
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Loading State
 * -----------------------------------------------------------------------------
 *
 * Presents a loading placeholder for the disbursement directory.
 *
 * Visual loading behavior is delegated to the shared Skeleton primitive.
 * -----------------------------------------------------------------------------
 */

import { Skeleton } from '@/components/ui';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementLoadingStateProps {
  readonly rows?: number;
}

export function DisbursementLoadingState({
  rows = 5,
}: DisbursementLoadingStateProps) {
  return (
    <div
      role="status"
      aria-label="Loading financial disbursements"
      aria-busy="true"
      className="space-y-3"
    >
      {Array.from({ length: Math.max(0, rows) }, (_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-4"
        >
          <Skeleton
            role="presentation"
            className="h-10 w-10 shrink-0"
          />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton
              role="presentation"
              className="h-4 w-1/3"
            />

            <Skeleton
              role="presentation"
              className="h-3 w-2/3"
            />
          </div>

          <Skeleton
            role="presentation"
            className="h-6 w-20 shrink-0"
          />
        </div>
      ))}
    </div>
  );
}
