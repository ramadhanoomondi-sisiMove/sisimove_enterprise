
'use client';

import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';
import type { AdminMessagingMessageType } from '@/features/admin/communications/messaging/models/admin-messaging-message.enums';

import { cn } from '@/foundation/utils/cn';

import { MessagingMessageComposer } from './MessagingMessageComposer';
import { MessagingMessageList } from './MessagingMessageList';

export interface MessagingConversationThreadProps {
  readonly messages: readonly AdminMessagingMessage[];
  readonly currentUserPublicId?: string;
  readonly senderLabels?: Readonly<Record<string, string>>;
  readonly imageUrls?: Readonly<Record<string, string>>;
  readonly fileDownloadUrls?: Readonly<Record<string, string>>;
  readonly isLoading?: boolean;
  readonly isSending?: boolean;
  readonly canSendMessages?: boolean;
  readonly onSend: (payload: {
    type: AdminMessagingMessageType;
    content: string;
  }) => void | Promise<void>;
  readonly className?: string;
}

export function MessagingConversationThread({
  messages,
  currentUserPublicId,
  senderLabels,
  imageUrls,
  fileDownloadUrls,
  isLoading = false,
  isSending = false,
  canSendMessages = true,
  onSend,
  className,
}: MessagingConversationThreadProps) {
  return (
    <section
      className={cn(
        'flex min-h-0 flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
      aria-label="Conversation thread"
    >
      <div className="min-h-0 flex-1 overflow-y-auto px-3 sm:px-4">
        <MessagingMessageList
          messages={messages}
          currentUserPublicId={currentUserPublicId}
          senderLabels={senderLabels}
          imageUrls={imageUrls}
          fileDownloadUrls={fileDownloadUrls}
          isLoading={isLoading}
        />
      </div>

      <MessagingMessageComposer
        onSend={onSend}
        isSending={isSending}
        disabled={!canSendMessages}
      />
    </section>
  );
}

export default MessagingConversationThread;
