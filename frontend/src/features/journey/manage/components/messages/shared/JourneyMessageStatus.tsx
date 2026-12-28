
import type { HTMLAttributes } from 'react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/foundation/utils/cn';
import type { ProviderJourneyMessage } from '@/features/journey/manage/models/provider-journey-message.model';

export interface JourneyMessageStatusProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  readonly message: Pick<
    ProviderJourneyMessage,
    | 'status'
    | 'isSent'
    | 'isEdited'
    | 'isDeleted'
    | 'isModerated'
  >;
  readonly showEdited?: boolean;
}

function formatStatus(status: string): string {
  const normalized = status.trim();

  if (!normalized) {
    return 'Unknown';
  }

  return normalized
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function JourneyMessageStatus({
  message,
  showEdited = true,
  className,
  ...props
}: JourneyMessageStatusProps) {
  const statusLabel = message.isModerated
    ? 'Moderated'
    : message.isDeleted
      ? 'Deleted'
      : message.isSent
        ? formatStatus(message.status)
        : formatStatus(message.status);

  return (
    <span
      {...props}
      className={cn(
        'inline-flex min-w-0 items-center gap-1.5',
        className,
      )}
    >
      <Badge variant="outline" size="sm">
        {statusLabel}
      </Badge>

      {showEdited && message.isEdited && (
        <span className="text-xs text-[var(--foreground-muted)]">
          Edited
        </span>
      )}
    </span>
  );
}

export default JourneyMessageStatus;
