
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Messaging Messages Page
// -----------------------------------------------------------------------------

import { useState } from 'react';


import type {
  AdminMessagingMessage,
} from '@/features/admin/communications/messaging/models';

import {
  useAdminMessagingMessageOperations,
} from '@/features/admin/communications/messaging/hooks';

import {
  MessagingMessageDirectory,
} from '@/components/admin/communications/messaging/messages/directory/MessagingMessageDirectory';

import {
  MessagingMessageEditDialog,
  MessagingMessageDeleteDialog,
  MessagingMessageModerateDialog,
} from '@/components/admin/communications/messaging/operations';

// =============================================================================
// Types
// =============================================================================

type MessagingMessageOperation =
  | 'edit'
  | 'delete'
  | 'moderate'
  | null;

// =============================================================================
// Page
// =============================================================================

export default function AdminMessagingMessagesPage() {
  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  const [selectedMessage, setSelectedMessage] =
    useState<AdminMessagingMessage | null>(null);

  const [activeOperation, setActiveOperation] =
    useState<MessagingMessageOperation>(null);

  // ---------------------------------------------------------------------------
  // Message Operations
  // ---------------------------------------------------------------------------

  const {
    editMessageAsync,
    isEditingMessage,
    editMessageError,

    deleteMessageAsync,
    isDeletingMessage,
    deleteMessageError,

    moderateMessageAsync,
    isModeratingMessage,
    moderateMessageError,
  } = useAdminMessagingMessageOperations();

  const isOperationPending =
    isEditingMessage ||
    isDeletingMessage ||
    isModeratingMessage;

  // ---------------------------------------------------------------------------
  // Request Edit
  // ---------------------------------------------------------------------------

  function handleRequestEdit(
    message: AdminMessagingMessage,
  ): void {
    setSelectedMessage(message);
    setActiveOperation('edit');
  }

  // ---------------------------------------------------------------------------
  // Save Message
  // ---------------------------------------------------------------------------

  async function handleSaveMessage(
    content: string,
  ): Promise<void> {
    if (!selectedMessage) {
      return;
    }

    try {
      await editMessageAsync({
        conversationPublicId:
          selectedMessage.conversationPublicId,
        messagePublicId: selectedMessage.publicId,
        content,
      });

      setSelectedMessage(null);
      setActiveOperation(null);
    } catch {
      // Keep the edit dialog open so the user can retry.
    }
  }

  // ---------------------------------------------------------------------------
  // Request Delete
  // ---------------------------------------------------------------------------

  function handleRequestDelete(
    message: AdminMessagingMessage,
  ): void {
    setSelectedMessage(message);
    setActiveOperation('delete');
  }

  // ---------------------------------------------------------------------------
  // Confirm Delete
  // ---------------------------------------------------------------------------

  async function handleConfirmDelete(): Promise<void> {
    if (!selectedMessage) {
      return;
    }

    try {
      await deleteMessageAsync({
        conversationPublicId:
          selectedMessage.conversationPublicId,
        messagePublicId: selectedMessage.publicId,
      });

      setSelectedMessage(null);
      setActiveOperation(null);
    } catch {
      // Keep the confirmation dialog open so the user can retry.
    }
  }

  // ---------------------------------------------------------------------------
  // Request Moderation
  // ---------------------------------------------------------------------------

  function handleRequestModerate(
    message: AdminMessagingMessage,
  ): void {
    setSelectedMessage(message);
    setActiveOperation('moderate');
  }

  // ---------------------------------------------------------------------------
  // Confirm Moderation
  // ---------------------------------------------------------------------------

  async function handleConfirmModerate(): Promise<void> {
    if (!selectedMessage) {
      return;
    }

    try {
      await moderateMessageAsync({
        conversationPublicId:
          selectedMessage.conversationPublicId,
        messagePublicId: selectedMessage.publicId,
      });

      setSelectedMessage(null);
      setActiveOperation(null);
    } catch {
      // Keep the confirmation dialog open so the user can retry.
    }
  }

  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  function handleDialogOpenChange(open: boolean): void {
    if (!open && !isOperationPending) {
      setSelectedMessage(null);
      setActiveOperation(null);
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          Message Management
        </h1>

        <p className="max-w-3xl text-sm leading-relaxed text-[var(--foreground-secondary)]">
          Browse and review platform messages, inspect their conversation
          references, monitor message status, and oversee communication
          activity across the platform.
        </p>
      </div>

      {/* Operation Errors */}

      {editMessageError && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger)]/5 px-4 py-3 text-sm text-[var(--danger)]"
        >
          {editMessageError.message ||
            'Unable to edit the message. Please try again.'}
        </div>
      )}

      {deleteMessageError && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger)]/5 px-4 py-3 text-sm text-[var(--danger)]"
        >
          {deleteMessageError.message ||
            'Unable to delete the message. Please try again.'}
        </div>
      )}

      {moderateMessageError && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger)]/5 px-4 py-3 text-sm text-[var(--danger)]"
        >
          {moderateMessageError.message ||
            'Unable to moderate the message. Please try again.'}
        </div>
      )}

      {/* Message Directory */}

      <MessagingMessageDirectory
        onEdit={handleRequestEdit}
        onDelete={handleRequestDelete}
        onModerate={handleRequestModerate}
      />

      {/* Edit Message Dialog */}

      {selectedMessage && activeOperation === 'edit' && (
        <MessagingMessageEditDialog
          open
          onOpenChange={handleDialogOpenChange}
          message={selectedMessage}
          onSave={handleSaveMessage}
          isSaving={isEditingMessage}
        />
      )}

      {/* Delete Message Dialog */}

      {selectedMessage && activeOperation === 'delete' && (
        <MessagingMessageDeleteDialog
          open
          onOpenChange={handleDialogOpenChange}
          messagePublicId={selectedMessage.publicId}
          onConfirm={handleConfirmDelete}
          isDeleting={isDeletingMessage}
        />
      )}

      {/* Moderate Message Dialog */}

      {selectedMessage && activeOperation === 'moderate' && (
        <MessagingMessageModerateDialog
          open
          onOpenChange={handleDialogOpenChange}
          messagePublicId={selectedMessage.publicId}
          onConfirm={handleConfirmModerate}
          isModerating={isModeratingMessage}
        />
      )}

    </div>
  );
}
