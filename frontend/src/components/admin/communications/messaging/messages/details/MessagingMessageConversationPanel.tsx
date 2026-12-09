
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageConversationPanelProps {
  readonly message: AdminMessagingMessage;
  readonly conversationLabel?: string;
  readonly className?: string;
}

export function MessagingMessageConversationPanel({
  message,
  conversationLabel,
  className,
}: MessagingMessageConversationPanelProps) {
  const normalizedLabel = conversationLabel?.trim();

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="message-conversation-heading"
    >
      <div>
        <h3
          id="message-conversation-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Associated Conversation
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Conversation linked to this message.
        </p>
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
        {normalizedLabel && (
          <p className="mb-2 text-sm font-medium text-[var(--foreground)]">
            {normalizedLabel}
          </p>
        )}

        <dl className="space-y-1">
          <dt className="text-xs font-medium text-[var(--muted-foreground)]">
            Conversation ID
          </dt>

          <dd className="break-all text-sm text-[var(--foreground)]">
            {message.conversationPublicId}
          </dd>
        </dl>
      </div>
    </section>
  );
}

export default MessagingMessageConversationPanel;
