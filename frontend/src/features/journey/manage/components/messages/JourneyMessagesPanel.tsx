
'use client';

import type { HTMLAttributes } from 'react';

import type {
  ProviderJourneyConversation,
  ProviderJourneyConversationCollection,
} from '@/features/journey/manage/models/provider-journey-conversation.model';

import { Card } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

import {
  JourneyConversationList,
} from './directory/JourneyConversationList';

import {
  JourneyConversationDetails,
} from './conversation/JourneyConversationDetails';

import {
  JourneyConversationDetailsSkeleton,
} from './conversation/JourneyConversationDetailsSkeleton';

import {
  JourneyMessageThread,
} from './thread/JourneyMessageThread';

import type {
  JourneyMessageGroupData,
} from './thread/JourneyMessageList';

import {
  JourneyMessageComposer,
} from './composer/JourneyMessageComposer';

import type {
  JourneyConversationParticipantProfile,
} from './conversation/JourneyConversationParticipants';

export interface JourneyMessagesPanelProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly conversations: ProviderJourneyConversationCollection;
  readonly selectedConversation?: ProviderJourneyConversation | null;
  readonly selectedConversationPublicId?: string;

  readonly messageGroups: readonly JourneyMessageGroupData[];

  readonly isConversationsLoading?: boolean;
  readonly isConversationLoading?: boolean;
  readonly isMessagesLoading?: boolean;
  readonly isSendingMessage?: boolean;

  readonly messageValue: string;
  readonly onMessageChange: (value: string) => void;
  readonly onSendMessage: (content: string) => void;

  readonly onSelectConversation: (conversationPublicId: string) => void;

  readonly profilesByMemberPublicId?: Readonly<
    Record<string, JourneyConversationParticipantProfile>
  >;

  readonly currentUserPublicId?: string;
  readonly disabled?: boolean;
}

export function JourneyMessagesPanel({
  conversations,
  selectedConversation,
  selectedConversationPublicId,
  messageGroups,
  isConversationsLoading = false,
  isConversationLoading = false,
  isMessagesLoading = false,
  isSendingMessage = false,
  messageValue,
  onMessageChange,
  onSendMessage,
  onSelectConversation,
  profilesByMemberPublicId = {},
  disabled = false,
  className,
  ...props
}: JourneyMessagesPanelProps) {
  const activeConversation = selectedConversation ?? null;

  return (
    <section
      {...props}
      className={cn('w-full', className)}
      aria-label="Journey messages centre"
    >
      <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-[minmax(260px,320px)_minmax(0,1fr)]">
        {/* Conversation directory */}
        <Card
          variant="default"
          padding="md"
          className="min-w-0"
        >
          <JourneyConversationList
            conversations={conversations}
            selectedConversationPublicId={selectedConversationPublicId}
            isLoading={isConversationsLoading}
            onSelectConversation={onSelectConversation}
          />
        </Card>

        {/* Active conversation */}
        <Card
          variant="default"
          padding="md"
          className="flex min-h-[600px] min-w-0 flex-col gap-4"
        >
          {isConversationLoading ? (
            <JourneyConversationDetailsSkeleton />
          ) : activeConversation ? (
            <>
              <JourneyConversationDetails
                conversation={activeConversation}
                profilesByMemberPublicId={profilesByMemberPublicId}
              />

              <div className="min-h-0 flex-1 overflow-y-auto border-t border-[var(--border)] pt-4">
                <JourneyMessageThread
                  groups={messageGroups}
                  isLoading={isMessagesLoading}
                />
              </div>

              <div className="border-t border-[var(--border)] pt-4">
                <JourneyMessageComposer
                  value={messageValue}
                  onChange={onMessageChange}
                  onSend={onSendMessage}
                  sending={isSendingMessage}
                  disabled={
                    disabled ||
                    isSendingMessage ||
                    !activeConversation.canReceiveMessages
                  }
                />
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center">
              <p className="max-w-sm text-center text-sm text-[var(--foreground-muted)]">
                Select a journey conversation to view messages.
              </p>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}

export default JourneyMessagesPanel;
