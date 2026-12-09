
import type { AdminMessagingParticipant } from '@/features/admin/communications/messaging/models';

import { MessagingParticipantCard } from './MessagingParticipantCard';

import { cn } from '@/foundation/utils/cn';

export interface MessagingParticipantListProps {
  readonly participants: AdminMessagingParticipant[];

  readonly onMarkRead?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onRemove?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly onLeave?: (
    participant: AdminMessagingParticipant,
  ) => void;

  readonly className?: string;
}

export function MessagingParticipantList({
  participants,
  onMarkRead,
  onRemove,
  onLeave,
  className,
}: MessagingParticipantListProps) {
  if (participants.length === 0) {
    return (
      <section
        aria-label="Conversation participants"
        className={cn(
          'rounded-xl border border-dashed border-[var(--border)]',
          'bg-[var(--surface)] px-5 py-10 text-center',
          className,
        )}
      >
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No participants found
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          There are currently no participants in this conversation.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="conversation-participants-heading"
      className={cn('space-y-4', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="conversation-participants-heading"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Participants
          </h2>

          <p className="text-sm text-[var(--foreground-muted)]">
            Members associated with this conversation.
          </p>
        </div>

        <span className="rounded-full bg-[var(--background-muted)] px-3 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {participants.length}{' '}
          {participants.length === 1 ? 'participant' : 'participants'}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {participants.map((participant) => (
          <MessagingParticipantCard
            key={participant.publicId}
            participant={participant}
            onMarkRead={onMarkRead}
            onRemove={onRemove}
            onLeave={onLeave}
          />
        ))}
      </div>
    </section>
  );
}
