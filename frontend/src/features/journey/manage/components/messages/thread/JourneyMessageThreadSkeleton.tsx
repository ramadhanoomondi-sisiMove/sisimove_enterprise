
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/foundation/utils/cn';

export interface JourneyMessageThreadSkeletonProps {
  readonly messageCount?: number;
  readonly className?: string;
}

export function JourneyMessageThreadSkeleton({
  messageCount = 5,
  className,
}: JourneyMessageThreadSkeletonProps) {
  const count = Number.isFinite(messageCount)
    ? Math.min(12, Math.max(1, Math.floor(messageCount)))
    : 5;

  return (
    <div
      className={cn('flex w-full flex-col gap-5', className)}
      role="status"
      aria-label="Loading journey messages"
      aria-busy="true"
    >
      {Array.from({ length: count }, (_, index) => {
        const isCurrentUser = index % 2 === 1;

        return (
          <div
            key={index}
            className={cn(
              'flex items-end gap-2',
              isCurrentUser ? 'justify-end' : 'justify-start',
            )}
          >
            {!isCurrentUser && (
              <Skeleton
                radius="full"
                className="h-8 w-8 shrink-0"
                role="presentation"
                aria-label={undefined}
              />
            )}

            <div
              className={cn(
                'flex max-w-[75%] flex-col gap-2',
                isCurrentUser && 'items-end',
              )}
            >
              {!isCurrentUser && (
                <Skeleton
                  className="h-3 w-20"
                  role="presentation"
                  aria-label={undefined}
                />
              )}

              <Skeleton
                radius="lg"
                className={cn(
                  'h-12',
                  index % 3 === 0
                    ? 'w-56'
                    : index % 3 === 1
                      ? 'w-40'
                      : 'w-48',
                )}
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
        );
      })}
    </div>
  );
}

export default JourneyMessageThreadSkeleton;
