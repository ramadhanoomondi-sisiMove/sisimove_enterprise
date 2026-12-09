
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

import { cn } from '@/foundation/utils/cn';

import { MessagingMessageAuditInformation } from './MessagingMessageAuditInformation';
import { MessagingMessageContentPanel } from './MessagingMessageContentPanel';
import { MessagingMessageConversationPanel } from './MessagingMessageConversationPanel';
import { MessagingMessageIdentityPanel } from './MessagingMessageIdentityPanel';
import { MessagingMessageLifecyclePanel } from './MessagingMessageLifecyclePanel';
import { MessagingMessageSenderPanel } from './MessagingMessageSenderPanel';

export interface MessagingMessageDetailsLayoutProps {
  readonly message: AdminMessagingMessage;
  readonly senderLabel?: string;
  readonly conversationLabel?: string;
  readonly imageUrl?: string;
  readonly fileDownloadUrl?: string;
  readonly className?: string;
}

export function MessagingMessageDetailsLayout({
  message,
  senderLabel,
  conversationLabel,
  imageUrl,
  fileDownloadUrl,
  className,
}: MessagingMessageDetailsLayoutProps) {
  return (
    <div className={cn('space-y-6', className)}>
      <MessagingMessageIdentityPanel message={message} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <MessagingMessageContentPanel
          message={message}
          imageUrl={imageUrl}
          fileDownloadUrl={fileDownloadUrl}
        />

        <MessagingMessageSenderPanel
          message={message}
          senderLabel={senderLabel}
        />

        <MessagingMessageConversationPanel
          message={message}
          conversationLabel={conversationLabel}
        />

        <MessagingMessageLifecyclePanel message={message} />

        <MessagingMessageAuditInformation message={message} />
      </div>
    </div>
  );
}

export default MessagingMessageDetailsLayout;
