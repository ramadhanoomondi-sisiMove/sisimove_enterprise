
import type { AdminMessagingMessage } from '@/features/admin/communications/messaging/models/admin-messaging-message.model';
import { AdminMessagingMessageType } from '@/features/admin/communications/messaging/models/admin-messaging-message.enums';

import { cn } from '@/foundation/utils/cn';

import { MessagingFileMessage } from './MessagingFileMessage';
import { MessagingImageMessage } from './MessagingImageMessage';
import { MessagingSystemMessage } from './MessagingSystemMessage';
import { MessagingTextMessage } from './MessagingTextMessage';

export interface MessagingMessageContentProps {
  readonly message: AdminMessagingMessage;
  readonly imageUrl?: string;
  readonly fileDownloadUrl?: string;
  readonly className?: string;
}

export function MessagingMessageContent({
  message,
  imageUrl,
  fileDownloadUrl,
  className,
}: MessagingMessageContentProps) {
  const content = message.content ?? '';

  switch (message.type) {
    case AdminMessagingMessageType.TEXT:
      return (
        <MessagingTextMessage
          content={content}
          className={className}
        />
      );

    case AdminMessagingMessageType.IMAGE:
      return (
        <MessagingImageMessage
          assetPublicId={message.assetPublicId}
          content={content}
          imageUrl={imageUrl}
          className={className}
        />
      );

    case AdminMessagingMessageType.FILE:
      return (
        <MessagingFileMessage
          assetPublicId={message.assetPublicId}
          content={content}
          downloadUrl={fileDownloadUrl}
          className={className}
        />
      );

    case AdminMessagingMessageType.SYSTEM:
      return (
        <MessagingSystemMessage
          content={content}
          className={cn('w-full', className)}
        />
      );

    default:
      return (
        <MessagingTextMessage
          content={content || 'Unsupported message type.'}
          className={className}
        />
      );
  }
}

export default MessagingMessageContent;
