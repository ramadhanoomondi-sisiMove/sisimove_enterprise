import { Skeleton, Spinner } from '@/components/ui';

export interface OtpChallengeLoadingStateProps {
  readonly label?: string;
  readonly variant?: 'spinner' | 'skeleton';
  readonly rows?: number;
  readonly className?: string;
}

export function OtpChallengeLoadingState({
  label = 'Loading OTP challenges',
  variant = 'skeleton',
  rows = 4,
  className,
}: OtpChallengeLoadingStateProps) {
  if (variant === 'spinner') {
    return (
      <div
        role="status"
        aria-label={label}
        className={[
          'flex min-h-40 items-center justify-center',
          className,
        ].filter(Boolean).join(' ')}
      >
        <Spinner size="md" label={label} />
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      className={['space-y-4', className].filter(Boolean).join(' ')}
    >
      {Array.from({ length: Math.max(1, rows) }, (_, index) => (
        <div
          key={index}
          className="flex items-center justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--border)] p-4"
        >
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-56 max-w-full" />
          </div>

          <Skeleton className="h-6 w-20 shrink-0" />
        </div>
      ))}
    </div>
  );
}