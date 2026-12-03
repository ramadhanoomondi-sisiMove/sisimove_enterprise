
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Loading State
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present loading placeholders for Session content.
// - Reuse the shared Skeleton primitive.
// - Keep loading presentation consistent across Session surfaces.
//
// -----------------------------------------------------------------------------

import {
  Skeleton,
} from '@/components/ui';

export interface SessionLoadingStateProps {
  readonly rows?: number;
  readonly className?: string;
}

export function SessionLoadingState({
  rows = 4,
  className,
}: SessionLoadingStateProps) {
  return (
    <div
      role="status"
      aria-label="Loading Sessions"
      aria-busy="true"
      className={[
        'w-full',
        'space-y-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {Array.from(
        { length: Math.max(1, rows) },
        (_, index) => (
          <div
            key={index}
            className={[
              'flex',
              'items-center',
              'gap-4',
              'rounded-[var(--radius-lg)]',
              'border',
              'border-[var(--border)]',
              'bg-[var(--surface)]',
              'p-4',
            ].join(' ')}
          >
            <Skeleton className="h-10 w-10 shrink-0 rounded-full" />

            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>

            <Skeleton className="h-6 w-20 shrink-0" />
          </div>
        ),
      )}
    </div>
  );
}

export default SessionLoadingState;
