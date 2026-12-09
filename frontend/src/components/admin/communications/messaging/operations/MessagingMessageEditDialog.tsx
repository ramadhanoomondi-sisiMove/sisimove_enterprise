
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Edit Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the existing message content.
// - Allow the message content to be edited.
// - Validate the updated content.
// - Delegate the edit operation to the parent.
// - Support loading and disabled states.
// - Initialize form state when the dialog opens.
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

import type {
  AdminMessagingMessage,
} from '@/features/admin/communications/messaging/models/admin-messaging-message.model';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageEditDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly message: AdminMessagingMessage;
  readonly onSave: (content: string) => void;
  readonly isSaving?: boolean;
}

interface MessagingMessageEditFormProps {
  readonly message: AdminMessagingMessage;
  readonly onSave: (content: string) => void;
  readonly onCancel: () => void;
  readonly isSaving: boolean;
}

// =============================================================================
// Messaging Message Edit Form
// =============================================================================

function MessagingMessageEditForm({
  message,
  onSave,
  onCancel,
  isSaving,
}: MessagingMessageEditFormProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [content, setContent] = useState(message.content);

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const normalizedContent = content.trim();

    if (
      !normalizedContent ||
      normalizedContent === message.content ||
      isSaving
    ) {
      return;
    }

    onSave(normalizedContent);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      {/* Message Reference */}

      <div className="space-y-1">
        <p className="text-xs font-medium text-[var(--foreground-muted)]">
          Message public ID
        </p>

        <p className="break-all rounded-lg border border-[var(--border)] bg-[var(--background-subtle)] px-3 py-2 font-mono text-xs text-[var(--foreground)]">
          {message.publicId}
        </p>
      </div>

      {/* Message Content */}

      <div className="space-y-2">
        <label
          htmlFor="messaging-message-edit-content"
          className="block text-sm font-medium text-[var(--foreground)]"
        >
          Message content
          <span className="ml-1 text-[var(--danger)]">*</span>
        </label>

        <textarea
          id="messaging-message-edit-content"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Enter message content"
          rows={5}
          required
          disabled={isSaving}
          className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--primary)]"
        />
      </div>

      {/* Actions */}

      <div className="flex justify-end gap-2 border-t border-[var(--border)] pt-4">
        <Button
          type="button"
          size="md"
          variant="outline"
          onClick={onCancel}
          disabled={isSaving}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          size="md"
          variant="primary"
          loading={isSaving}
          disabled={
            !content.trim() ||
            content.trim() === message.content
          }
        >
          Save changes
        </Button>
      </div>
    </form>
  );
}

// =============================================================================
// Messaging Message Edit Dialog
// =============================================================================

export function MessagingMessageEditDialog({
  open,
  onOpenChange,
  message,
  onSave,
  isSaving = false,
}: MessagingMessageEditDialogProps) {
  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean): void {
    if (!nextOpen && isSaving) {
      return;
    }

    onOpenChange(nextOpen);
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Edit message"
      description="Update the content of this messaging message."
      size="md"
      closeOnBackdropClick={!isSaving}
      closeOnEscape={!isSaving}
      showCloseButton={!isSaving}
    >
      {open && (
        <MessagingMessageEditForm
          key={message.publicId}
          message={message}
          onSave={onSave}
          onCancel={() => handleOpenChange(false)}
          isSaving={isSaving}
        />
      )}
    </Dialog>
  );
}
