
import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';
import { JourneyMessageTimestamp } from '../shared/JourneyMessageTimestamp';

export interface JourneyMessageSystemEventProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly content: string;
  readonly timestamp?: Date;
}

export function JourneyMessageSystemEvent({
  content,
  timestamp,
  className,
  ...props
}: JourneyMessageSystemEventProps) {
  const message = content.trim();

  if (!message) {
    return null;
  }

  return (
    <div
      {...props}
      role="status"
      className={cn(
        'flex w-full flex-col items-center gap-1 py-2',
        className,
      )}
    >
      <p
        className={cn(
          'max-w-[85%] rounded-full',
          'bg-[var(--background-muted)]',
          'px-3 py-1.5',
          'text-center text-xs',
          'text-[var(--foreground-secondary)]',
        )}
      >
        {message}
      </p>

      {timestamp && (
        <JourneyMessageTimestamp
          value={timestamp}
          format="time"
        />
      )}
    </div>
  );
}

export default JourneyMessageSystemEvent;
