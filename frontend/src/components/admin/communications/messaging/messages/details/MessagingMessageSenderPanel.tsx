
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

export interface MessagingMessageSenderPanelProps {
  readonly message: AdminMessagingMessage;
  readonly senderLabel?: string;
  readonly className?: string;
}

export function MessagingMessageSenderPanel({
  message,
  senderLabel,
  className,
}: MessagingMessageSenderPanelProps) {
  const normalizedSenderLabel = senderLabel?.trim();

  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="message-sender-heading"
    >
      <div>
        <h3
          id="message-sender-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Message Sender
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Sender information associated with this message.
        </p>
      </div>

      <div className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--surface-muted)] text-sm font-semibold text-[var(--foreground)]">
          {normalizedSenderLabel
            ? normalizedSenderLabel.charAt(0).toUpperCase()
            : 'S'}
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <p className="truncate text-sm font-medium text-[var(--foreground)]">
            {normalizedSenderLabel || 'Sender'}
          </p>

          <p className="break-all text-xs text-[var(--muted-foreground)]">
            {message.senderPublicId}
          </p>
        </div>
      </div>
    </section>
  );
}

export default MessagingMessageSenderPanel;
