
'use client';

import type { ReactNode } from 'react';

import { JourneyConversationCard } from './JourneyConversationCard';

import type {
  ProviderJourneyConversationSummary,
} from '../../models/provider-journey-detail.model';

export interface JourneyConversationListProps {
  readonly conversations: readonly ProviderJourneyConversationSummary[];
  readonly selectedConversationPublicId?: string | null;
  readonly onSelectConversation: (conversationPublicId: string) => void;
  readonly renderConversation: (
    conversation: ProviderJourneyConversationSummary,
  ) => ReactNode;
  readonly emptyMessage?: string;
  readonly className?: string;
}

export function JourneyConversationList({
  conversations,
  selectedConversationPublicId = null,
  onSelectConversation,
  renderConversation,
  emptyMessage = 'No conversations are available for this journey.',
  className,
}: JourneyConversationListProps) {
  if (conversations.length === 0) {
    return (
      <div
        role="status"
        className={[
          'rounded-xl border border-dashed border-border',
          'px-4 py-8 text-center',
          'text-sm text-muted-foreground',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div
      aria-label="Journey conversations"
      className={[
        'flex flex-col gap-3',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {conversations.map((conversation) => (
        <JourneyConversationCard
          key={conversation.publicId}
          conversationPublicId={conversation.publicId}
          isSelected={
            conversation.publicId === selectedConversationPublicId
          }
          onSelect={onSelectConversation}
        >
          {renderConversation(conversation)}
        </JourneyConversationCard>
      ))}
    </div>
  );
}
