
'use client';

import type { HTMLAttributes } from 'react';

import type {
  ProviderJourneyMessageCollection,
} from '@/features/journey/manage/models/provider-journey-message.model';
import { cn } from '@/foundation/utils/cn';
import { JourneyMessageGroup } from './JourneyMessageGroup';

export interface JourneyMessageGroupData {
  readonly id: string;
  readonly messages: ProviderJourneyMessageCollection;
  readonly senderName: string;
  readonly senderAvatarUrl?: string;
  readonly isCurrentUser?: boolean;
}

export interface JourneyMessageListProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly groups: readonly JourneyMessageGroupData[];
  readonly showSender?: boolean;
  readonly showStatus?: boolean;
}

export function JourneyMessageList({
  groups,
  showSender = true,
  showStatus = true,
  className,
  ...props
}: JourneyMessageListProps) {
  if (groups.length === 0) {
    return null;
  }

  return (
    <div
      {...props}
      className={cn('flex flex-col gap-4', className)}
      role="log"
      aria-label="Journey messages"
      aria-live="polite"
      aria-relevant="additions text"
    >
      {groups.map((group) => (
        <JourneyMessageGroup
          key={group.id}
          messages={group.messages}
          senderName={group.senderName}
          senderAvatarUrl={group.senderAvatarUrl}
          isCurrentUser={group.isCurrentUser}
          showSender={showSender}
          showStatus={showStatus}
        />
      ))}
    </div>
  );
}

export default JourneyMessageList;
