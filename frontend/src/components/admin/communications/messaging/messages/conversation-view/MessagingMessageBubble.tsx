
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

import { MessagingMessageContent } from '../content/MessagingMessageContent';
import { MessagingMessageTimestamp } from './MessagingMessageTimestamp';

export interface MessagingMessageBubbleProps {
  readonly message: AdminMessagingMessage;
  readonly isCurrentUser?: boolean;
  readonly senderLabel?: string;
  readonly imageUrl?: string;
  readonly fileDownloadUrl?: string;
  readonly className?: string;
}

export function MessagingMessageBubble({
  message,
  isCurrentUser = false,
  senderLabel,
  imageUrl,
  fileDownloadUrl,
  className,
}: MessagingMessageBubbleProps) {
  const isSystemMessage = message.isSystem;

  if (isSystemMessage) {
    return (
      <div className={cn('w-full', className)}>
        <MessagingMessageContent
          message={message}
          imageUrl={imageUrl}
          fileDownloadUrl={fileDownloadUrl}
        />
        <div className="mt-1 text-center">
          <MessagingMessageTimestamp
            timestamp={message.sentAt}
            compact
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex w-full',
        isCurrentUser ? 'justify-end' : 'justify-start',
        className,
      )}
    >
      <div
        className={cn(
          'max-w-[85%] space-y-2 rounded-2xl px-4 py-3 sm:max-w-[75%]',
          isCurrentUser
            ? 'rounded-br-sm bg-[var(--primary)] text-white'
            : 'rounded-bl-sm border border-[var(--border)] bg-[var(--surface)]',
        )}
      >
        {!isCurrentUser && senderLabel && (
          <p className="text-xs font-semibold text-[var(--muted-foreground)]">
            {senderLabel}
          </p>
        )}

        <MessagingMessageContent
          message={message}
          imageUrl={imageUrl}
          fileDownloadUrl={fileDownloadUrl}
        />

        <div
          className={cn(
            'flex items-center justify-end gap-2',
            isCurrentUser
              ? 'text-white/70'
              : 'text-[var(--muted-foreground)]',
          )}
        >
          <MessagingMessageTimestamp
            timestamp={message.sentAt}
            compact
            className={isCurrentUser ? 'text-white/70' : undefined}
          />

          {isCurrentUser && message.isEdited && (
            <span className="text-xs">Edited</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MessagingMessageBubble;
