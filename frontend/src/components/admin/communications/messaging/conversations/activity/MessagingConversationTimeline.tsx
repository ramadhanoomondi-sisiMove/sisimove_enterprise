
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models';

import { cn } from '@/foundation/utils/cn';

import { MessagingConversationTimelineItem } from './MessagingConversationTimelineItem';

export interface MessagingConversationTimelineProps {
  readonly messages: AdminMessagingMessage[];
  readonly className?: string;
}

export function MessagingConversationTimeline({
  messages,
  className,
}: MessagingConversationTimelineProps) {
  if (messages.length === 0) {
    return (
      <section
        aria-label="Conversation timeline"
        className={cn(
          'rounded-xl border border-dashed border-[var(--border)]',
          'bg-[var(--surface)] px-5 py-10 text-center',
          className,
        )}
      >
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No conversation activity
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          Messages will appear here when activity is recorded.
        </p>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="conversation-timeline-heading"
      className={cn('space-y-4', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2
            id="conversation-timeline-heading"
            className="text-base font-semibold text-[var(--foreground)]"
          >
            Conversation timeline
          </h2>

          <p className="text-sm text-[var(--foreground-muted)]">
            Messages and recorded conversation activity.
          </p>
        </div>

        <span className="rounded-full bg-[var(--background-muted)] px-3 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {messages.length} {messages.length === 1 ? 'message' : 'messages'}
        </span>
      </div>

      <ol className="space-y-3">
        {messages.map((message) => (
          <li key={message.publicId}>
            <MessagingConversationTimelineItem message={message} />
          </li>
        ))}
      </ol>
    </section>
  );
}
