
import type {
  AdminMessagingConversation,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingConversationTypeBadge,
  MessagingDateTime,
  MessagingPublicId,
  MessagingStatusBadge,
} from '@/components/admin/communications/messaging/shared';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationIdentityPanelProps {
  readonly conversation: AdminMessagingConversation;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function MessagingConversationIdentityPanel({
  conversation,
  className,
}: MessagingConversationIdentityPanelProps) {
  return (
    <section
      aria-labelledby="conversation-identity-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="conversation-identity-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Conversation identity
        </h2>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Core identifiers and classification of this conversation.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {/* Public Identifier */}

        <div className="min-w-0 space-y-2">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Conversation ID
          </dt>

          <dd>
            <MessagingPublicId
              publicId={conversation.publicId}
            />
          </dd>
        </div>

        {/* Conversation Type */}

        <div className="space-y-2">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Conversation type
          </dt>

          <dd>
            <MessagingConversationTypeBadge
              type={conversation.type}
            />
          </dd>
        </div>

        {/* Conversation Status */}

        <div className="space-y-2">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Current status
          </dt>

          <dd>
            <MessagingStatusBadge
              status={conversation.status}
            />
          </dd>
        </div>

        {/* Conversation Classification */}

        <div className="space-y-2">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Classification
          </dt>

          <dd className="flex flex-wrap gap-2">
            {conversation.isJourneyConversation && (
              <span className="rounded-md border border-[var(--border)] px-2 py-1 text-xs text-[var(--foreground)]">
                Journey conversation
              </span>
            )}

            {conversation.isDirectConversation && (
              <span className="rounded-md border border-[var(--border)] px-2 py-1 text-xs text-[var(--foreground)]">
                Direct conversation
              </span>
            )}
          </dd>
        </div>

        {/* Created At */}

        <div className="space-y-2">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Created
          </dt>

          <dd className="text-sm text-[var(--foreground)]">
            <MessagingDateTime
              value={conversation.createdAt}
            />
          </dd>
        </div>

        {/* Last Updated */}

        <div className="space-y-2">
          <dt className="text-xs font-medium text-[var(--foreground-secondary)]">
            Last updated
          </dt>

          <dd className="text-sm text-[var(--foreground)]">
            <MessagingDateTime
              value={conversation.updatedAt}
            />
          </dd>
        </div>

      </dl>
    </section>
  );
}
