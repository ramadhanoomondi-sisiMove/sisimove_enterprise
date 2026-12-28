
import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';
import type { ProviderJourneyMessage } from '@/features/journey/manage/models/provider-journey-message.model';

import {
  JourneyMessageSender,
  JourneyMessageStatus,
  JourneyMessageTimestamp,
} from '../shared';

export interface JourneyMessageBubbleProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly message: ProviderJourneyMessage;
  readonly senderName: string;
  readonly senderAvatarUrl?: string;
  readonly isCurrentUser?: boolean;
  readonly showSender?: boolean;
  readonly showStatus?: boolean;
}

export function JourneyMessageBubble({
  message,
  senderName,
  senderAvatarUrl,
  isCurrentUser = false,
  showSender = true,
  showStatus = true,
  className,
  ...props
}: JourneyMessageBubbleProps) {
  if (message.isSystem) {
    return null;
  }

  const content = message.isUsable
    ? message.content?.trim()
    : undefined;

  return (
    <div
      {...props}
      className={cn(
        'flex w-full min-w-0',
        isCurrentUser ? 'justify-end' : 'justify-start',
        className,
      )}
    >
      <article
        className={cn(
          'flex max-w-[85%] min-w-0 flex-col gap-1.5',
          'rounded-2xl px-3 py-2.5 sm:max-w-[75%]',
          isCurrentUser
            ? 'rounded-br-md bg-[var(--brand-soft)]'
            : 'rounded-bl-md border border-[var(--border)] bg-[var(--surface)]',
        )}
      >
        {showSender && !isCurrentUser && (
          <JourneyMessageSender
            name={senderName}
            avatarUrl={senderAvatarUrl}
            showAvatar
          />
        )}

        <div className="min-w-0 whitespace-pre-wrap break-words text-sm text-[var(--foreground)]">
          {content || (
            <span className="italic text-[var(--foreground-muted)]">
              {message.isUsable
                ? 'No message content'
                : 'This message is unavailable.'}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <JourneyMessageTimestamp
            value={message.sentAt}
            format="time"
          />

          {showStatus && isCurrentUser && (
            <JourneyMessageStatus
              message={message}
              showEdited
            />
          )}
        </div>
      </article>
    </div>
  );
}

export default JourneyMessageBubble;
