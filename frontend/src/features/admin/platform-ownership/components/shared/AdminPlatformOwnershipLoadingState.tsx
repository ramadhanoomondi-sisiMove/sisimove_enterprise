
'use client';

import { Card, Skeleton, Spinner } from '@/components/ui';

export interface AdminPlatformOwnershipLoadingStateProps {
  label?: string;
  showDetails?: boolean;
  className?: string;
}

/**
 * Loading state for Admin Platform Ownership resources.
 */
export function AdminPlatformOwnershipLoadingState({
  label = 'Loading platform ownership...',
  showDetails = true,
  className,
}: AdminPlatformOwnershipLoadingStateProps) {
  return (
    <section
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={className}
    >
      <div className="mb-5 flex items-center gap-3">
        <Spinner size="md" label={label} />

        <p className="text-sm font-medium text-[var(--foreground-secondary)]">
          {label}
        </p>
      </div>

      {showDetails && (
        <div className="grid gap-4 md:grid-cols-2">
          <Card padding="lg">
            <Skeleton className="mb-4 h-4 w-32" />

            <Skeleton className="h-7 w-48" />

            <Skeleton className="mt-3 h-4 w-36" />
          </Card>

          <Card padding="lg">
            <Skeleton className="mb-4 h-4 w-36" />

            <Skeleton className="h-7 w-24" />

            <Skeleton className="mt-3 h-4 w-40" />
          </Card>

          <Card padding="lg" className="md:col-span-2">
            <Skeleton className="mb-4 h-4 w-40" />

            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </Card>
        </div>
      )}
    </section>
  );
}
