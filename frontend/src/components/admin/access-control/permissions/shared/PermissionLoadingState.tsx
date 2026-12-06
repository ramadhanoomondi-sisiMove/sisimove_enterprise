import {
  Skeleton,
  Spinner,
} from '@/components/ui';

export interface PermissionLoadingStateProps {
  rows?: number;
}

export function PermissionLoadingState({
  rows = 4,
}: PermissionLoadingStateProps) {
  const safeRows = Math.max(1, Math.min(rows, 10));

  return (
    <div
      role="status"
      aria-label="Loading permissions"
      aria-busy="true"
      className="w-full space-y-4"
    >
      <div className="flex items-center gap-3">
        <Spinner
          size="sm"
          label="Loading permissions"
        />

        <span className="text-sm font-medium text-[var(--foreground-secondary)]">
          Loading permissions...
        </span>
      </div>

      <Skeleton className="h-8 w-48" />

      <Skeleton className="h-4 w-72 max-w-full" />

      <div className="space-y-3">
        {Array.from(
          { length: safeRows },
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-4"
            >
              <Skeleton className="h-10 w-10 shrink-0" />

              <div className="min-w-0 flex-1 space-y-2">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
              </div>

              <Skeleton className="h-6 w-20 shrink-0" />
            </div>
          ),
        )}
      </div>

      <span className="sr-only">
        Loading permissions. Please wait.
      </span>
    </div>
  );
}