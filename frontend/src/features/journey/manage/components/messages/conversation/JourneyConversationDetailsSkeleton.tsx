
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/foundation/utils/cn';

export interface JourneyConversationDetailsSkeletonProps {
  readonly className?: string;
  readonly showParticipants?: boolean;
}

export function JourneyConversationDetailsSkeleton({
  className,
  showParticipants = true,
}: JourneyConversationDetailsSkeletonProps) {
  return (
    <div
      className={cn('w-full space-y-6', className)}
      role="status"
      aria-label="Loading conversation details"
      aria-busy="true"
    >
      {/* Conversation header */}
      <div className="flex items-center gap-3">
        <Skeleton
          radius="full"
          className="h-11 w-11 shrink-0"
          role="presentation"
          aria-label={undefined}
        />

        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton
            className="h-4 w-48 max-w-full"
            role="presentation"
            aria-label={undefined}
          />

          <Skeleton
            className="h-3 w-32 max-w-full"
            role="presentation"
            aria-label={undefined}
          />
        </div>
      </div>

      {/* Conversation guidance */}
      <div className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--border)] p-4">
        <Skeleton
          className="h-4 w-52 max-w-full"
          role="presentation"
          aria-label={undefined}
        />

        <Skeleton
          className="h-3 w-full"
          role="presentation"
          aria-label={undefined}
        />

        <Skeleton
          className="h-3 w-11/12"
          role="presentation"
          aria-label={undefined}
        />

        <Skeleton
          className="h-3 w-4/5"
          role="presentation"
          aria-label={undefined}
        />
      </div>

      {/* Participants */}
      {showParticipants && (
        <div className="space-y-4">
          <Skeleton
            className="h-4 w-28"
            role="presentation"
            aria-label={undefined}
          />

          {Array.from({ length: 3 }, (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              <Skeleton
                radius="full"
                className="h-9 w-9 shrink-0"
                role="presentation"
                aria-label={undefined}
              />

              <div className="flex-1 space-y-2">
                <Skeleton
                  className="h-3 w-32"
                  role="presentation"
                  aria-label={undefined}
                />

                <Skeleton
                  className="h-2.5 w-20"
                  role="presentation"
                  aria-label={undefined}
                />
              </div>

              <Skeleton
                className="h-5 w-14"
                role="presentation"
                aria-label={undefined}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JourneyConversationDetailsSkeleton;
