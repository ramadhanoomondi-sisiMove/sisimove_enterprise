
// =============================================================================
// sisiMove Admin — Recovery Loading State
// =============================================================================
//
// Skeleton loading presentation for Recovery directory and detail screens.
//
// Uses the shared sisiMove Skeleton primitive.
//
// =============================================================================

import { Skeleton } from '@/components/ui';

// =============================================================================
// Props
// =============================================================================

export interface RecoveryLoadingStateProps {
  readonly rows?: number;
  readonly variant?: 'directory' | 'detail';
}

// =============================================================================
// Directory Skeleton
// =============================================================================

function RecoveryDirectorySkeleton({
  rows,
}: {
  readonly rows: number;
}) {
  return (
    <div
      role="status"
      aria-label="Loading recoveries"
      aria-busy="true"
      className="w-full space-y-4"
    >
      <Skeleton className="h-10 w-full max-w-sm" />

      <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
        <div className="flex items-center gap-4 border-b border-[var(--border)] bg-[var(--background-subtle)] px-4 py-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-3 flex-1"
            />
          ))}
        </div>

        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b border-[var(--border-subtle)] px-4 py-4 last:border-b-0"
          >
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-4 flex-1" />
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// Detail Skeleton
// =============================================================================

function RecoveryDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading recovery details"
      aria-busy="true"
      className="w-full space-y-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-7 w-56" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--border)] p-5"
          >
            <Skeleton className="h-3 w-28" />
            <Skeleton className="h-5 w-44 max-w-full" />
            <Skeleton className="h-3 w-32" />
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// Component
// =============================================================================

export function RecoveryLoadingState({
  rows = 5,
  variant = 'directory',
}: RecoveryLoadingStateProps) {
  if (variant === 'detail') {
    return <RecoveryDetailSkeleton />;
  }

  const safeRows = Math.max(1, Math.min(rows, 10));

  return <RecoveryDirectorySkeleton rows={safeRows} />;
}
