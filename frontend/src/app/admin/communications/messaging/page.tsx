
'use client';

// -----------------------------------------------------------------------------
// sisiMove Admin — Messaging Management Page
// -----------------------------------------------------------------------------

import {
  useState,
} from 'react';

import {
  Button,
} from '@/components/ui';

import type {
  AdminMessagingConversation,
} from '@/features/admin/communications/messaging/models';

import {
  useAdminMessagingConversationOperations,
} from '@/features/admin/communications/messaging/hooks';

import {
  MessagingOverview,
} from '@/components/admin/communications/messaging/overview';

import {
  MessagingConversationDirectory,
} from '@/components/admin/communications/messaging/conversations/directory/MessagingConversationDirectory';

import {
  MessagingConversationCreateDialog,
  MessagingConversationCloseDialog,
} from '@/components/admin/communications/messaging/operations';

import type {
  MessagingConversationCreatePayload,
} from '@/components/admin/communications/messaging/operations';

// =============================================================================
// Page
// =============================================================================

export default function AdminMessagingPage() {
  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const [selectedConversation, setSelectedConversation] =
    useState<AdminMessagingConversation | null>(null);

  // ---------------------------------------------------------------------------
  // Conversation Operations
  // ---------------------------------------------------------------------------

  const {
    createConversationAsync,
    isCreatingConversation,
    createConversationError,
    closeConversationAsync,
    isClosingConversation,
    closeConversationError,
  } = useAdminMessagingConversationOperations();

  // ---------------------------------------------------------------------------
  // Create Conversation
  // ---------------------------------------------------------------------------

  async function handleCreateConversation(
    payload: MessagingConversationCreatePayload,
  ): Promise<void> {
    try {
      await createConversationAsync({
        payload,
      });

      setIsCreateDialogOpen(false);
    } catch {
      // Keep the dialog open. The mutation error is displayed below.
    }
  }

  // ---------------------------------------------------------------------------
  // Close Conversation
  // ---------------------------------------------------------------------------

  function handleRequestClose(
    conversation: AdminMessagingConversation,
  ): void {
    setSelectedConversation(conversation);
  }

  async function handleConfirmClose(): Promise<void> {
    if (!selectedConversation) {
      return;
    }

    try {
      await closeConversationAsync({
        conversationPublicId: selectedConversation.publicId,
      });

      setSelectedConversation(null);
    } catch {
      // Keep the confirmation dialog open so the user can retry.
    }
  }

  function handleCloseDialogChange(open: boolean): void {
    if (!open && !isClosingConversation) {
      setSelectedConversation(null);
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="space-y-6">

      {/* Page Header */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            Messaging Management
          </h1>

          <p className="max-w-3xl text-sm leading-relaxed text-[var(--foreground-secondary)]">
            Monitor platform messaging activity, review conversation
            statistics, manage conversations and oversee communication
            across the sisiMove platform.
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={() => setIsCreateDialogOpen(true)}
        >
          Create conversation
        </Button>
      </div>

      {/* Operation Errors */}

      {createConversationError && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger)]/5 px-4 py-3 text-sm text-[var(--danger)]"
        >
          {createConversationError.message ||
            'Unable to create the conversation. Please try again.'}
        </div>
      )}

      {closeConversationError && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--danger)]/30 bg-[var(--danger)]/5 px-4 py-3 text-sm text-[var(--danger)]"
        >
          {closeConversationError.message ||
            'Unable to close the conversation. Please try again.'}
        </div>
      )}

      {/* Overview */}

      <MessagingOverview />

      {/* Conversation Directory */}

      <MessagingConversationDirectory
        onClose={handleRequestClose}
      />

      {/* Create Conversation Dialog */}

      <MessagingConversationCreateDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onCreate={handleCreateConversation}
        isCreating={isCreatingConversation}
      />

      {/* Close Conversation Dialog */}

      <MessagingConversationCloseDialog
        open={selectedConversation !== null}
        onOpenChange={handleCloseDialogChange}
        conversationPublicId={
          selectedConversation?.publicId ?? ''
        }
        onConfirm={handleConfirmClose}
        isClosing={isClosingConversation}
      />

    </div>
  );
}
