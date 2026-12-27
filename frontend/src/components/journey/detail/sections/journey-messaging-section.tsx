
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Journey Messaging Section
// -----------------------------------------------------------------------------
//
// Presents Messaging conversations associated with an authenticated Journey.
//
// Responsibilities:
// - display Journey-associated conversations;
// - display conversation headers and participant/activity information;
// - display conversation messages;
// - provide the existing message composer.
//
// Non-responsibilities:
// - no conversation creation;
// - no participant management;
// - no message lifecycle implementation;
// - no independent Journey query;
// - no global Messaging conversation listing.
//
// Messaging remains the owning bounded context for conversations and messages.
// Journey supplies the associated conversation projections.
//
// -----------------------------------------------------------------------------

import type { HTMLAttributes } from 'react';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

// -----------------------------------------------------------------------------
// Journey Models
// -----------------------------------------------------------------------------

import type { MyJourney } from "@/features/journey/models";

// -----------------------------------------------------------------------------
// Messaging Components
// -----------------------------------------------------------------------------

import {
  MessagingConversationHeader,
  MessagingMessageList,
  MessagingMessageComposer,
} from '@/components/messaging';

// =============================================================================
// Props
// =============================================================================

export interface JourneyMessagingSectionProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  readonly journey: MyJourney;
  readonly currentMemberPublicId?: string;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyMessagingSection({
  journey,
  currentMemberPublicId,
  className,
  ...props
}: JourneyMessagingSectionProps) {
  const conversations = journey.conversations;

  return (
    <section
      {...props}
      aria-label="Journey messaging"
      className={cn(
        'min-w-0 space-y-5',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Section Heading                                                     */}
      {/* ------------------------------------------------------------------- */}

      <header>
        <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
          Journey conversations
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          View and participate in conversations associated with this Journey.
        </p>
      </header>

      {/* ------------------------------------------------------------------- */}
      {/* Empty State                                                         */}
      {/* ------------------------------------------------------------------- */}

      {conversations.length === 0 && (
        <div className="rounded-[var(--radius-xl)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            No conversations yet
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Conversations associated with this Journey will appear here.
          </p>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Conversation Workspaces                                             */}
      {/* ------------------------------------------------------------------- */}

      {conversations.map((conversation) => (
        <article
          key={conversation.publicId}
          aria-label="Journey conversation"
          className={cn(
            'min-w-0 overflow-hidden',
            'rounded-[var(--radius-xl)]',
            'border border-[var(--border)]',
            'bg-[var(--surface)]',
          )}
        >
          {/* Conversation Header */}

          <div className="border-b border-[var(--border)] p-4 sm:p-5">
            <MessagingConversationHeader
              conversationPublicId={conversation.publicId}
              currentMemberPublicId={currentMemberPublicId}
            />
          </div>

          {/* Conversation Messages */}

          <div className="min-w-0 p-4 sm:p-5">
            <MessagingMessageList
              conversationPublicId={conversation.publicId}
              currentMemberPublicId={currentMemberPublicId}
            />
          </div>

          {/* Message Composer */}

          <div className="border-t border-[var(--border)] p-4 sm:p-5">
            <MessagingMessageComposer
              conversationPublicId={conversation.publicId}
              disabled={
                !conversation.isUsable ||
                !conversation.canReceiveMessages
              }
            />
          </div>
        </article>
      ))}
    </section>
  );
}

export default JourneyMessagingSection;
