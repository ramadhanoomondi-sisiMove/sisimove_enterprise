
import type { AdminMessagingConversation } from '@/features/admin/communications/messaging/models';

import { MessagingPublicId } from '@/components/admin/communications/messaging/shared';
import { cn } from '@/foundation/utils/cn';

export interface MessagingConversationJourneyPanelProps {
  readonly conversation: AdminMessagingConversation;
  readonly className?: string;
}

export function MessagingConversationJourneyPanel({
  conversation,
  className,
}: MessagingConversationJourneyPanelProps) {
  return (
    <section
      aria-labelledby="conversation-journey-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="conversation-journey-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Linked journey
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          Journey reference associated with this conversation.
        </p>
      </div>

      {conversation.isJourneyConversation ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Journey public ID
          </p>

          <MessagingPublicId
            publicId={conversation.journeyPublicId}
            className="text-sm"
            truncate={false}
          />
        </div>
      ) : (
        <p className="text-sm text-[var(--foreground-muted)]">
          This is a direct conversation, not a journey conversation.
        </p>
      )}
    </section>
  );
}
