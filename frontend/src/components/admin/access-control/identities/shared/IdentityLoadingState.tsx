
import { Skeleton } from '@/components/ui/skeleton';

interface IdentityLoadingStateProps {
  readonly rows?: number;
}

export function IdentityLoadingState({
  rows = 4,
}: IdentityLoadingStateProps) {
  return (
    <div
      role="status"
      aria-label="Loading identities"
      className="space-y-4"
    >
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] p-4"
        >
          <Skeleton className="h-10 w-10 shrink-0" radius="full" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3 w-1/2" />
          </div>

          <Skeleton className="h-6 w-20 shrink-0" radius="full" />
        </div>
      ))}
    </div>
  );
}
