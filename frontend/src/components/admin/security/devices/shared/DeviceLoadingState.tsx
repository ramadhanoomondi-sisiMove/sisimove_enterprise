import {
  Skeleton,
  Spinner,
} from '@/components/ui';

export interface DeviceLoadingStateProps {
  readonly label?: string;
  readonly variant?: 'spinner' | 'skeleton';
  readonly rows?: number;
  readonly className?: string;
}

export function DeviceLoadingState({
  label = 'Loading devices',
  variant = 'skeleton',
  rows = 4,
  className,
}: DeviceLoadingStateProps) {
  if (variant === 'spinner') {
    return (
      <div
        role="status"
        aria-label={label}
        className={[
          'flex',
          'min-h-32',
          'items-center',
          'justify-center',
          'gap-3',
          'text-sm',
          'text-[var(--foreground-muted)]',
          className,
        ].filter(Boolean).join(' ')}
      >
        <Spinner size="md" label={label} />
        <span>{label}</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      className={[
        'space-y-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      {Array.from(
        { length: Math.max(1, rows) },
        (_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] p-4"
          >
            <Skeleton className="h-10 w-10 shrink-0" radius="full" />

            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton className="h-4 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>

            <Skeleton className="h-6 w-20" radius="full" />
          </div>
        ),
      )}
      <span className="sr-only">
        {label}
      </span>
    </div>
  );
}