import {
  Skeleton,
  Spinner,
} from '@/components/ui';

import { cn } from '@/foundation/utils/cn';

export interface MessagingLoadingStateProps {
  variant?: 'spinner' | 'skeleton';
  label?: string;
  rows?: number;
  className?: string;
}

export function MessagingLoadingState({
  variant = 'skeleton',
  label = 'Loading messaging',
  rows = 3,
  className,
}: MessagingLoadingStateProps) {
  if (variant === 'spinner') {
    return (
      <div
        role="status"
        aria-label={label}
        className={cn(
          'flex w-full items-center justify-center gap-3 py-8',
          className,
        )}
      >
        <Spinner size="lg" label={label} />

        <span className="text-sm text-[var(--foreground-muted)]">
          {label}
        </span>
      </div>
    );
  }

  const safeRows = Math.max(1, Math.min(Math.floor(rows), 10));

  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      className={cn('flex flex-col gap-4', className)}
    >
      {Array.from({ length: safeRows }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-3 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4"
        >
          <Skeleton
            radius="full"
            className="h-10 w-10 shrink-0"
            aria-label="Loading participant"
          />

          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton
              className="h-3 w-2/5"
              aria-label="Loading title"
            />
            <Skeleton
              className="h-3 w-3/5"
              aria-label="Loading description"
            />
          </div>

          <Skeleton
            className="h-6 w-16"
            aria-label="Loading status"
          />
        </div>
      ))}

      <span className="sr-only">{label}</span>
    </div>
  );
}