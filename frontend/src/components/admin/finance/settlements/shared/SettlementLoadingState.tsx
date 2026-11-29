
import {
  Skeleton,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Loading State
// -----------------------------------------------------------------------------

export interface SettlementLoadingStateProps {
  readonly rows?: number;
  readonly className?: string;
}

export function SettlementLoadingState({
  rows = 3,
  className,
}: SettlementLoadingStateProps) {
  return (
    <div
      role="status"
      aria-label="Loading settlements"
      aria-busy="true"
      className={[
        'space-y-3',
        className,
      ].filter(Boolean).join(' ')}
    >
      {Array.from(
        { length: Math.max(0, rows) },
        (_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-4"
          >
            <Skeleton className="h-10 w-10 shrink-0" />

            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>

            <Skeleton className="h-5 w-20 shrink-0" />
          </div>
        ),
      )}
    </div>
  );
}
