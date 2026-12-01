
import { Skeleton } from '@/components/ui';

export interface AccountingLoadingStateProps {
  readonly rows?: number;
  readonly label?: string;
  readonly className?: string;
}

export function AccountingLoadingState({
  rows = 3,
  label = 'Loading accounting data',
  className,
}: AccountingLoadingStateProps) {
  const rowCount = Math.max(1, Math.min(Math.floor(rows), 10));

  return (
    <div
      role="status"
      aria-label={label}
      aria-busy="true"
      className={[
        'w-full space-y-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      {Array.from({ length: rowCount }).map((_, index) => (
        <div
          key={index}
          className="flex items-center gap-4 rounded-[var(--radius-md)] border border-[var(--border-subtle)] p-4"
        >
          <Skeleton className="h-9 w-9 shrink-0" />

          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-3 w-2/5" />
            <Skeleton className="h-3 w-3/5" />
          </div>

          <Skeleton className="h-4 w-20 shrink-0" />
        </div>
      ))}

      <span className="sr-only">{label}</span>
    </div>
  );
}
