
'use client';

export interface JourneyUnreadMessageIndicatorProps {
  readonly count: number;
  readonly label?: string;
  readonly showZero?: boolean;
  readonly className?: string;
}

export function JourneyUnreadMessageIndicator({
  count,
  label = 'unread',
  showZero = false,
  className,
}: JourneyUnreadMessageIndicatorProps) {
  const safeCount = Number.isFinite(count)
    ? Math.max(0, Math.floor(count))
    : 0;

  if (safeCount === 0 && !showZero) {
    return null;
  }

  return (
    <span
      aria-label={`${safeCount} ${label} messages`}
      title={`${safeCount} ${label} messages`}
      className={[
        'inline-flex min-w-6 items-center justify-center',
        'rounded-full px-2 py-0.5',
        'text-xs font-semibold tabular-nums',
        safeCount > 0
          ? 'bg-primary text-primary-foreground'
          : 'bg-muted text-muted-foreground',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {safeCount > 99 ? '99+' : safeCount}
    </span>
  );
}
