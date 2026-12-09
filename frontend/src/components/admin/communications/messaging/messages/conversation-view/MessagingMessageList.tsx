
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

import { MessagingMessageBubble } from './MessagingMessageBubble';

export interface MessagingMessageListProps {
  readonly messages: readonly AdminMessagingMessage[];
  readonly currentUserPublicId?: string;
  readonly senderLabels?: Readonly<Record<string, string>>;
  readonly imageUrls?: Readonly<Record<string, string>>;
  readonly fileDownloadUrls?: Readonly<Record<string, string>>;
  readonly isLoading?: boolean;
  readonly emptyMessage?: string;
  readonly className?: string;
}

export function MessagingMessageList({
  messages,
  currentUserPublicId,
  senderLabels = {},
  imageUrls = {},
  fileDownloadUrls = {},
  isLoading = false,
  emptyMessage = 'No messages in this conversation yet.',
  className,
}: MessagingMessageListProps) {
  if (isLoading && messages.length === 0) {
    return (
      <div
        className={cn('space-y-4 py-4', className)}
        role="status"
        aria-live="polite"
      >
        <p className="text-center text-sm text-[var(--muted-foreground)]">
          Loading messages...
        </p>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div
        className={cn(
          'flex min-h-40 items-center justify-center rounded-lg border border-dashed border-[var(--border)] p-6',
          className,
        )}
      >
        <p className="text-center text-sm text-[var(--muted-foreground)]">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn('space-y-4 py-4', className)}
      role="log"
      aria-label="Conversation messages"
      aria-live="polite"
      aria-relevant="additions"
    >
      {messages.map((message) => {
        const isCurrentUser =
          Boolean(currentUserPublicId) &&
          message.senderPublicId === currentUserPublicId;

        return (
          <MessagingMessageBubble
            key={message.publicId}
            message={message}
            isCurrentUser={isCurrentUser}
            senderLabel={senderLabels[message.senderPublicId]}
            imageUrl={imageUrls[message.publicId]}
            fileDownloadUrl={fileDownloadUrls[message.publicId]}
          />
        );
      })}
    </div>
  );
}

export default MessagingMessageList;
