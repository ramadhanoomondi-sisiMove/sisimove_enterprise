export interface DeviceDateProps {
  readonly value?: Date | string | null;
  readonly fallback?: string;
  readonly dateStyle?: Intl.DateTimeFormatOptions['dateStyle'];
  readonly timeStyle?: Intl.DateTimeFormatOptions['timeStyle'];
  readonly includeTime?: boolean;
  readonly className?: string;
}

export function DeviceDate({
  value,
  fallback = '—',
  dateStyle = 'medium',
  timeStyle = 'short',
  includeTime = true,
  className,
}: DeviceDateProps) {
  if (!value) {
    return (
      <span className={className}>
        {fallback}
      </span>
    );
  }

  const date = value instanceof Date
    ? value
    : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return (
      <span className={className}>
        {fallback}
      </span>
    );
  }

  const formatted = new Intl.DateTimeFormat('en-KE', {
    dateStyle,
    ...(includeTime ? { timeStyle } : {}),
  }).format(date);

  return (
    <time
      dateTime={date.toISOString()}
      className={className}
    >
      {formatted}
    </time>
  );
}