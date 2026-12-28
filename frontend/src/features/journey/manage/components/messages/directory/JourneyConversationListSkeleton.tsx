
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationListSkeletonProps {
  readonly count?: number;
  readonly className?: string;
}

export function JourneyConversationListSkeleton({
  count = 4,
  className,
}: JourneyConversationListSkeletonProps) {
  const itemCount = Number.isFinite(count)
    ? Math.min(10, Math.max(1, Math.floor(count)))
    : 4;

  return (
    <div
      className={cn('w-full space-y-3', className)}
      role="status"
      aria-label="Loading journey conversations"
      aria-busy="true"
    >
      {Array.from({ length: itemCount }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] p-3"
        >
          <Skeleton
            radius="full"
            className="h-11 w-11 shrink-0"
            role="presentation"
            aria-label={undefined}
          />

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <Skeleton
                className="h-3.5 w-36 max-w-full"
                role="presentation"
                aria-label={undefined}
              />

              <Skeleton
                className="h-3 w-12 shrink-0"
                role="presentation"
                aria-label={undefined}
              />
            </div>

            <Skeleton
              className="h-3 w-4/5 max-w-full"
              role="presentation"
              aria-label={undefined}
            />

            <div className="flex items-center gap-2">
              <Skeleton
                className="h-2.5 w-16"
                role="presentation"
                aria-label={undefined}
              />

              <Skeleton
                className="h-2.5 w-12"
                role="presentation"
                aria-label={undefined}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default JourneyConversationListSkeleton;
