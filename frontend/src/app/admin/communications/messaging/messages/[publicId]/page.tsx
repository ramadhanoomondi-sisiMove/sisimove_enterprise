
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

import { Button } from '@/components/ui';

import {
  useAdminMessagingMessage,
  useAdminMessagingMessageOperations,
} from '@/features/admin/communications/messaging/hooks';

import {
  MessagingMessageDetailsLayout,
} from '@/components/admin/communications/messaging/messages/details';

import {
  MessagingErrorState,
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

import {
  MessagingMessageActionsMenu,
  MessagingMessageEditDialog,
  MessagingMessageDeleteDialog,
  MessagingMessageModerateDialog,
} from '@/components/admin/communications/messaging/operations';

// =============================================================================
// Types
// =============================================================================

type ActiveOperation = 'edit' | 'delete' | 'moderate' | null;

// =============================================================================
// Page
// =============================================================================

export default function AdminMessagingMessageDetailsPage() {
  const params = useParams<{ publicId: string }>();
  const publicId = params.publicId?.trim() ?? '';

  // ===========================================================================
  // Query
  // ===========================================================================

  const messageQuery = useAdminMessagingMessage(publicId);

  // ===========================================================================
  // Operations
  // ===========================================================================

  const operations = useAdminMessagingMessageOperations();

  // ===========================================================================
  // Dialog State
  // ===========================================================================

  const [activeOperation, setActiveOperation] =
    useState<ActiveOperation>(null);

  // ===========================================================================
  // Retry
  // ===========================================================================

  const handleRetry = () => {
    void messageQuery.refetch();
  };

  // ===========================================================================
  // Edit Message
  // ===========================================================================

  const handleEditMessage = async (content: string) => {
    const message = messageQuery.message;

    if (!message) return;

    try {
      await operations.editMessageAsync({
        conversationPublicId: message.conversationPublicId,
        messagePublicId: message.publicId,
        content,
      });

      setActiveOperation(null);
    } catch {
      // Keep the dialog open so the user can retry.
    }
  };

  // ===========================================================================
  // Delete Message
  // ===========================================================================

  const handleDeleteMessage = async () => {
    const message = messageQuery.message;

    if (!message) return;

    try {
      await operations.deleteMessageAsync({
        conversationPublicId: message.conversationPublicId,
        messagePublicId: message.publicId,
      });

      setActiveOperation(null);
    } catch {
      // Keep the dialog open so the user can retry.
    }
  };

  // ===========================================================================
  // Moderate Message
  // ===========================================================================

  const handleModerateMessage = async () => {
    const message = messageQuery.message;

    if (!message) return;

    try {
      await operations.moderateMessageAsync({
        conversationPublicId: message.conversationPublicId,
        messagePublicId: message.publicId,
      });

      setActiveOperation(null);
    } catch {
      // Keep the dialog open so the user can retry.
    }
  };

  // ===========================================================================
  // Loading State
  // ===========================================================================

  if (messageQuery.isLoading) {
    return (
      <MessagingLoadingState
        variant="skeleton"
        rows={5}
        label="Loading message details..."
      />
    );
  }

  // ===========================================================================
  // Error State
  // ===========================================================================

  if (messageQuery.isError || !messageQuery.message) {
    return (
      <div className="space-y-4">
        <MessagingErrorState
          title="Unable to load message"
          description="The message details could not be loaded. Please try again."
        />

        <Button
          type="button"
          variant="outline"
          onClick={handleRetry}
        >
          Try again
        </Button>
      </div>
    );
  }

  const message = messageQuery.message;

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <div className="space-y-6">
      {/* Page Header and Operations */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Message details
          </h1>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            View and manage this message.
          </p>
        </div>

        <MessagingMessageActionsMenu
          message={message}
          onEdit={() => setActiveOperation('edit')}
          onDelete={() => setActiveOperation('delete')}
          onModerate={() => setActiveOperation('moderate')}
        />
      </div>

      {/* Operation Errors */}

      {operations.editMessageError && (
        <p className="text-sm text-[var(--danger)]" role="alert">
          {operations.editMessageError.message}
        </p>
      )}

      {operations.deleteMessageError && (
        <p className="text-sm text-[var(--danger)]" role="alert">
          {operations.deleteMessageError.message}
        </p>
      )}

      {operations.moderateMessageError && (
        <p className="text-sm text-[var(--danger)]" role="alert">
          {operations.moderateMessageError.message}
        </p>
      )}

      {/* Message Details */}

      <MessagingMessageDetailsLayout
        message={message}
      />

      {/* Edit Dialog */}

      <MessagingMessageEditDialog
        open={activeOperation === 'edit'}
        onOpenChange={(open) =>
          setActiveOperation(open ? 'edit' : null)
        }
        message={message}
        onSave={handleEditMessage}
        isSaving={operations.isEditingMessage}
      />

      {/* Delete Dialog */}

      <MessagingMessageDeleteDialog
        open={activeOperation === 'delete'}
        onOpenChange={(open) =>
          setActiveOperation(open ? 'delete' : null)
        }
        messagePublicId={message.publicId}
        onConfirm={handleDeleteMessage}
        isDeleting={operations.isDeletingMessage}
      />

      {/* Moderate Dialog */}

      <MessagingMessageModerateDialog
        open={activeOperation === 'moderate'}
        onOpenChange={(open) =>
          setActiveOperation(open ? 'moderate' : null)
        }
        messagePublicId={message.publicId}
        onConfirm={handleModerateMessage}
        isModerating={operations.isModeratingMessage}
      />
    </div>
  );
}
