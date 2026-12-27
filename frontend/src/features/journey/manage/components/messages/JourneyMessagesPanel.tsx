
'use client';

import { useMemo } from 'react';

import { JourneyConversationList } from './JourneyConversationList';
import { JourneyConversationDetails } from './JourneyConversationDetails';
import { JourneyUnreadMessageIndicator } from './JourneyUnreadMessageIndicator';

import type {
  ProviderJourneyConversationSummary,
} from '../../models/provider-journey-detail.model';

import type {
  ProviderJourneyMessage,
} from '../../models/provider-journey-message.model';

export interface JourneyMessagesPanelProps {
  readonly conversations: readonly ProviderJourneyConversationSummary[];
  readonly messages: readonly ProviderJourneyMessage[];
  readonly unreadMessagesCount: number;
  readonly selectedConversationPublicId?: string | null;
  readonly onSelectConversation: (conversationPublicId: string) => void;
  readonly isLoading?: boolean;
  readonly error?: string | null;
  readonly className?: string;
}

export function JourneyMessagesPanel({
  conversations,
  messages,
  unreadMessagesCount,
  selectedConversationPublicId = null,
  onSelectConversation,
  isLoading = false,
  error = null,
  className,
}: JourneyMessagesPanelProps) {
  const selectedConversation = useMemo(
    () =>
      conversations.find(
        (conversation) =>
          conversation.publicId === selectedConversationPublicId,
      ) ?? null,
    [conversations, selectedConversationPublicId],
  );

  return (
    <section
      aria-label="Journey messages"
      className={[
        'flex flex-col gap-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <header className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Messages
          </h2>
          <p className="text-sm text-muted-foreground">
            Conversations associated with this journey.
          </p>
        </div>

        <JourneyUnreadMessageIndicator
          count={unreadMessagesCount}
          label="unread"
        />
      </header>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {isLoading && conversations.length === 0 ? (
        <div
          role="status"
          className="rounded-xl border border-border px-4 py-8 text-center text-sm text-muted-foreground"
        >
          Loading conversations...
        </div>
      ) : (
        <div className="grid min-h-0 grid-cols-1 gap-4 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,1.8fr)]">
          <aside className="min-w-0">
            <JourneyConversationList
              conversations={conversations}
              selectedConversationPublicId={
                selectedConversationPublicId
              }
              onSelectConversation={onSelectConversation}
              renderConversation={(conversation) => (
                <div className="flex min-w-0 flex-col gap-1">
                  <span className="text-sm font-medium">
                    Conversation
                  </span>
                  <span className="break-all text-xs text-muted-foreground">
                    {conversation.publicId}
                  </span>
                </div>
              )}
            />
          </aside>

          <div className="min-w-0 rounded-xl border border-border p-4">
            {selectedConversation ? (
              <JourneyConversationDetails
                conversationPublicId={selectedConversation.publicId}
                messages={messages}
                isLoading={isLoading}
                error={error}
              />
            ) : (
              <div
                role="status"
                className="flex min-h-40 items-center justify-center text-center text-sm text-muted-foreground"
              >
                Select a conversation to view its messages.
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
