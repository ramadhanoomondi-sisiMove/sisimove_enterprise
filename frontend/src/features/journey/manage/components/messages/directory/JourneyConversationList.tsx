
'use client';

import type { HTMLAttributes } from 'react';

import type {
  ProviderJourneyConversationCollection,
} from '@/features/journey/manage/models/provider-journey-conversation.model';
import { cn } from '@/foundation/utils/cn';

import {
  JourneyConversationCard,
} from './JourneyConversationCard';
import {
  JourneyConversationEmptyState,
} from './JourneyConversationEmptyState';
import {
  JourneyConversationListHeader,
} from './JourneyConversationListHeader';
import {
  JourneyConversationListSkeleton,
} from './JourneyConversationListSkeleton';

export interface JourneyConversationListProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly conversations: ProviderJourneyConversationCollection;
  readonly selectedConversationPublicId?: string;
  readonly isLoading?: boolean;
  readonly onSelectConversation?: (conversationPublicId: string) => void;
  readonly title?: string;
  readonly description?: string;
  readonly loadingCount?: number;
}

export function JourneyConversationList({
  conversations,
  selectedConversationPublicId,
  isLoading = false,
  onSelectConversation,
  title,
  description,
  loadingCount = 4,
  className,
  ...props
}: JourneyConversationListProps) {
  return (
    <section
      {...props}
      className={cn('flex w-full flex-col gap-4', className)}
      aria-label={title ?? 'Journey conversations'}
    >
      <JourneyConversationListHeader
        title={title}
        description={description}
        conversationCount={isLoading ? undefined : conversations.length}
      />

      {isLoading ? (
        <JourneyConversationListSkeleton count={loadingCount} />
      ) : conversations.length === 0 ? (
        <JourneyConversationEmptyState />
      ) : (
        <div className="flex flex-col gap-3">
          {conversations.map((conversation) => (
            <JourneyConversationCard
              key={conversation.publicId}
              conversation={conversation}
              selected={
                conversation.publicId === selectedConversationPublicId
              }
              onClick={() =>
                onSelectConversation?.(conversation.publicId)
              }
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default JourneyConversationList;
