
import type { AdminMessagingConversation } from '@/features/admin/communications/messaging/models';

import { MessagingPublicId } from '@/components/admin/communications/messaging/shared';
import { cn } from '@/foundation/utils/cn';

export interface MessagingConversationInformationProps {
  readonly conversation: AdminMessagingConversation;
  readonly className?: string;
}

export function MessagingConversationInformation({
  conversation,
  className,
}: MessagingConversationInformationProps) {
  return (
    <section
      aria-labelledby="conversation-information-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="conversation-information-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Conversation information
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          Related journey, booking, participants and message information.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Journey
          </dt>
          <dd>
            <MessagingPublicId
              publicId={conversation.journeyPublicId}
            />
          </dd>
        </div>

        <div className="min-w-0 space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Booking
          </dt>
          <dd>
            {conversation.hasBooking && conversation.bookingPublicId ? (
              <MessagingPublicId
                publicId={conversation.bookingPublicId}
              />
            ) : (
              <span className="text-sm text-[var(--foreground-muted)]">
                No booking linked
              </span>
            )}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Participants
          </dt>
          <dd className="text-sm font-semibold text-[var(--foreground)]">
            {conversation.participantCount}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Messages
          </dt>
          <dd className="text-sm font-semibold text-[var(--foreground)]">
            {conversation.messageCount}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Booking linked
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {conversation.hasBooking ? 'Yes' : 'No'}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium text-[var(--foreground-muted)]">
            Conversation usable
          </dt>
          <dd className="text-sm text-[var(--foreground)]">
            {conversation.isUsable ? 'Yes' : 'No'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
