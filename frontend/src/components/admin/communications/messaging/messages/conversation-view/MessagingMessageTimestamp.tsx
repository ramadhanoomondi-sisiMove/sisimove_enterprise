
import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageTimestampProps {
  readonly timestamp: Date | string;
  readonly className?: string;
  readonly showDate?: boolean;
  readonly compact?: boolean;
}

export function MessagingMessageTimestamp({
  timestamp,
  className,
  showDate = false,
  compact = false,
}: MessagingMessageTimestampProps) {
  const date =
    timestamp instanceof Date ? timestamp : new Date(timestamp);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const formattedTimestamp = new Intl.DateTimeFormat(undefined, {
    ...(showDate
      ? {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }
      : {}),
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);

  const fullTimestamp = new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);

  return (
    <time
      dateTime={date.toISOString()}
      title={fullTimestamp}
      className={cn(
        'text-xs text-[var(--muted-foreground)]',
        compact && 'whitespace-nowrap',
        className,
      )}
    >
      {formattedTimestamp}
    </time>
  );
}

export default MessagingMessageTimestamp;
