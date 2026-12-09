
import type { AdminMessagingConversation } from '@/features/admin/communications/messaging/models';

import { MessagingPublicId } from '@/components/admin/communications/messaging/shared';
import { cn } from '@/foundation/utils/cn';

export interface MessagingConversationBookingPanelProps {
  readonly conversation: AdminMessagingConversation;
  readonly className?: string;
}

export function MessagingConversationBookingPanel({
  conversation,
  className,
}: MessagingConversationBookingPanelProps) {
  const hasBooking =
    conversation.hasBooking && Boolean(conversation.bookingPublicId);

  return (
    <section
      aria-labelledby="conversation-booking-heading"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface)] p-5',
        className,
      )}
    >
      <div className="mb-5 space-y-1">
        <h2
          id="conversation-booking-heading"
          className="text-base font-semibold text-[var(--foreground)]"
        >
          Linked booking
        </h2>

        <p className="text-sm text-[var(--foreground-muted)]">
          Booking reference associated with this conversation.
        </p>
      </div>

      {hasBooking && conversation.bookingPublicId ? (
        <div className="space-y-2">
          <p className="text-xs font-medium text-[var(--foreground-muted)]">
            Booking public ID
          </p>

          <MessagingPublicId
            publicId={conversation.bookingPublicId}
            truncate={false}
          />
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-[var(--border)] p-4">
          <p className="text-sm font-medium text-[var(--foreground)]">
            No booking linked
          </p>
          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            This conversation does not currently have an associated booking.
          </p>
        </div>
      )}
    </section>
  );
}
