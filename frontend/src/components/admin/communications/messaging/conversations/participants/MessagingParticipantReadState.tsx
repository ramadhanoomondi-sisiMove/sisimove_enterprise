
import type {
  AdminMessagingParticipant,
} from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingParticipantReadStateProps {
  readonly participant: AdminMessagingParticipant;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingParticipantReadState({
  participant,
  className,
}: MessagingParticipantReadStateProps) {
  const { hasReadPosition, lastReadAt } = participant;

  const formattedLastReadAt = lastReadAt
    ? new Intl.DateTimeFormat('en-KE', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(lastReadAt)
    : null;

  return (
    <div
      className={cn(
        'flex flex-col gap-1',
        className,
      )}
    >
      <span className="text-xs font-medium text-[var(--foreground-secondary)]">
        Message read position
      </span>

      <span
        className={cn(
          'text-sm font-medium',
          hasReadPosition
            ? 'text-[var(--success)]'
            : 'text-[var(--foreground-secondary)]',
        )}
      >
        {hasReadPosition
          ? 'Read position available'
          : 'No read position'}
      </span>

      {hasReadPosition && formattedLastReadAt && lastReadAt && (
        <time
          dateTime={lastReadAt.toISOString()}
          className="text-xs text-[var(--foreground-secondary)]"
        >
          Last read: {formattedLastReadAt}
        </time>
      )}
    </div>
  );
}
