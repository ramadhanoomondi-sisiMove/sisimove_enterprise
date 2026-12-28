
import type { HTMLAttributes } from 'react';

import type {
  ProviderJourneyMessageCollection,
} from '@/features/journey/manage/models/provider-journey-message.model';
import { cn } from '@/foundation/utils/cn';
import { JourneyMessageBubble } from './JourneyMessageBubble';

export interface JourneyMessageGroupProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly messages: ProviderJourneyMessageCollection;
  readonly senderName: string;
  readonly senderAvatarUrl?: string;
  readonly isCurrentUser?: boolean;
  readonly showSender?: boolean;
  readonly showStatus?: boolean;
}

export function JourneyMessageGroup({
  messages,
  senderName,
  senderAvatarUrl,
  isCurrentUser = false,
  showSender = true,
  showStatus = true,
  className,
  ...props
}: JourneyMessageGroupProps) {
  if (messages.length === 0) {
    return null;
  }

  return (
    <div
      {...props}
      className={cn('flex flex-col gap-1.5', className)}
    >
      {messages.map((message, index) => (
        <JourneyMessageBubble
          key={message.publicId}
          message={message}
          senderName={senderName}
          senderAvatarUrl={senderAvatarUrl}
          isCurrentUser={isCurrentUser}
          showSender={showSender && index === 0}
          showStatus={showStatus}
          className={cn(
            isCurrentUser ? 'self-end' : 'self-start',
          )}
        />
      ))}
    </div>
  );
}

export default JourneyMessageGroup;
