
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

import { MessagingConversationTimeline } from './MessagingConversationTimeline';

export interface MessagingConversationActivityPanelProps {
  readonly messages: AdminMessagingMessage[];
  readonly className?: string;
}

export function MessagingConversationActivityPanel({
  messages,
  className,
}: MessagingConversationActivityPanelProps) {
  return (
    <section
      aria-labelledby="conversation-activity-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5">
        <h2
          id="conversation-activity-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Conversation activity
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Review messages and activity recorded in this conversation.
        </p>
      </div>

      <MessagingConversationTimeline messages={messages} />
    </section>
  );
}
