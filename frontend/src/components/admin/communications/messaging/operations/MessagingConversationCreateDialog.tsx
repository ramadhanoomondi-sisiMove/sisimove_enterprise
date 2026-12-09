
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Conversation Create Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Capture the required conversation creation fields.
// - Support JOURNEY and DIRECT conversation types.
// - Capture an optional booking public ID.
// - Delegate conversation creation to the parent.
// - Keep API and mutation logic outside the presentation component.
//
// -----------------------------------------------------------------------------

import {
  useState,
  type FormEvent,
} from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

import {
  AdminMessagingConversationType,
} from '@/features/admin/communications/messaging/models/admin-messaging-conversation.enums';

// =============================================================================
// Types
// =============================================================================

export interface MessagingConversationCreatePayload {
  readonly type: AdminMessagingConversationType;
  readonly journeyPublicId: string;
  readonly bookingPublicId?: string;
}

export interface MessagingConversationCreateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onCreate: (
    payload: MessagingConversationCreatePayload,
  ) => void;
  readonly isCreating?: boolean;
}

// =============================================================================
// Messaging Conversation Create Dialog
// =============================================================================

export function MessagingConversationCreateDialog({
  open,
  onOpenChange,
  onCreate,
  isCreating = false,
}: MessagingConversationCreateDialogProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [type, setType] = useState<AdminMessagingConversationType>(
    AdminMessagingConversationType.JOURNEY,
  );

  const [journeyPublicId, setJourneyPublicId] = useState('');

  const [bookingPublicId, setBookingPublicId] = useState('');

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean): void {
    if (!nextOpen && isCreating) {
      return;
    }

    if (!nextOpen) {
      setType(AdminMessagingConversationType.JOURNEY);
      setJourneyPublicId('');
      setBookingPublicId('');
    }

    onOpenChange(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const normalizedJourneyPublicId = journeyPublicId.trim();
    const normalizedBookingPublicId = bookingPublicId.trim();

    if (!normalizedJourneyPublicId || isCreating) {
      return;
    }

    onCreate({
      type,
      journeyPublicId: normalizedJourneyPublicId,
      ...(normalizedBookingPublicId
        ? { bookingPublicId: normalizedBookingPublicId }
        : {}),
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Create conversation"
      description="Create a new messaging conversation."
      size="md"
      closeOnBackdropClick={!isCreating}
      closeOnEscape={!isCreating}
      showCloseButton={!isCreating}
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Conversation Type */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-conversation-type"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Conversation type
          </label>

          <select
            id="messaging-conversation-type"
            value={type}
            onChange={(event) =>
              setType(
                event.target.value as AdminMessagingConversationType,
              )
            }
            disabled={isCreating}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          >
            <option value={AdminMessagingConversationType.JOURNEY}>
              Journey
            </option>

            <option value={AdminMessagingConversationType.DIRECT}>
              Direct
            </option>
          </select>
        </div>

        {/* Journey Public ID */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-conversation-journey"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Journey public ID
            <span className="ml-1 text-[var(--danger)]">*</span>
          </label>

          <input
            id="messaging-conversation-journey"
            type="text"
            value={journeyPublicId}
            onChange={(event) =>
              setJourneyPublicId(event.target.value)
            }
            placeholder="Enter journey public ID"
            required
            disabled={isCreating}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Booking Public ID */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-conversation-booking"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Booking public ID
            <span className="ml-1 text-xs font-normal text-[var(--foreground-muted)]">
              (Optional)
            </span>
          </label>

          <input
            id="messaging-conversation-booking"
            type="text"
            value={bookingPublicId}
            onChange={(event) =>
              setBookingPublicId(event.target.value)
            }
            placeholder="Enter booking public ID"
            disabled={isCreating}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Actions */}

        <div className="flex justify-end gap-2 border-t border-[var(--border)] pt-4">
          <Button
            type="button"
            size="md"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isCreating}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            size="md"
            variant="primary"
            loading={isCreating}
            disabled={!journeyPublicId.trim()}
          >
            Create conversation
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
