
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

import { MessagingMessageContent } from '../content/MessagingMessageContent';

export interface MessagingMessageContentPanelProps {
  readonly message: AdminMessagingMessage;
  readonly imageUrl?: string;
  readonly fileDownloadUrl?: string;
  readonly className?: string;
}

export function MessagingMessageContentPanel({
  message,
  imageUrl,
  fileDownloadUrl,
  className,
}: MessagingMessageContentPanelProps) {
  return (
    <section
      className={cn('space-y-4', className)}
      aria-labelledby="message-content-heading"
    >
      <div>
        <h3
          id="message-content-heading"
          className="text-sm font-semibold text-[var(--foreground)]"
        >
          Message Content
        </h3>

        <p className="mt-1 text-xs text-[var(--muted-foreground)]">
          Message text and attached content.
        </p>
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
        <MessagingMessageContent
          message={message}
          imageUrl={imageUrl}
          fileDownloadUrl={fileDownloadUrl}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--muted-foreground)]">
            Has content
          </p>
          <p className="text-sm text-[var(--foreground)]">
            {message.hasContent ? 'Yes' : 'No'}
          </p>
        </div>

        <div className="space-y-1">
          <p className="text-xs font-medium text-[var(--muted-foreground)]">
            Has attachment
          </p>
          <p className="text-sm text-[var(--foreground)]">
            {message.hasAsset ? 'Yes' : 'No'}
          </p>
        </div>
      </div>
    </section>
  );
}

export default MessagingMessageContentPanel;
