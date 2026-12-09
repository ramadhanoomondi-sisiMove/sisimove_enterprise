
'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';

import { Button } from '@/components/ui';

import {
  useAdminMessagingConversation,
  useAdminMessagingMessages,
  useAdminMessagingConversationOperations,
  useAdminMessagingParticipantOperations,
} from '@/features/admin/communications/messaging/hooks';

import {
  AdminMessagingParticipantRole,
  type AdminMessagingParticipant,
} from '@/features/admin/communications/messaging/models';

import {
  MessagingConversationDetailsLayout,
} from '@/components/admin/communications/messaging/conversations/details';

import {
  MessagingErrorState,
  MessagingLoadingState,
} from '@/components/admin/communications/messaging/shared';

import {
  MessagingConversationActionsMenu,
  MessagingConversationCloseDialog,
  MessagingParticipantAddDialog,
  MessagingParticipantRemoveDialog,
  MessagingParticipantLeaveDialog,
} from '@/components/admin/communications/messaging/operations';

// =============================================================================
// Page
// =============================================================================

export default function AdminMessagingConversationDetailsPage() {
  const params = useParams<{ publicId: string }>();
  const publicId = params.publicId?.trim() ?? '';

  // ===========================================================================
  // Queries
  // ===========================================================================

  const conversationQuery =
    useAdminMessagingConversation(publicId);

  const messagesQuery =
    useAdminMessagingMessages({
      conversationPublicId: publicId,
    });

  // ===========================================================================
  // Operations
  // ===========================================================================

  const conversationOperations =
    useAdminMessagingConversationOperations();

  const participantOperations =
    useAdminMessagingParticipantOperations();

  // ===========================================================================
  // Dialog State
  // ===========================================================================

  const [isCloseDialogOpen, setIsCloseDialogOpen] =
    useState(false);

  const [isAddDialogOpen, setIsAddDialogOpen] =
    useState(false);

  const [selectedParticipant, setSelectedParticipant] =
    useState<AdminMessagingParticipant | null>(null);

  const [isRemoveDialogOpen, setIsRemoveDialogOpen] =
    useState(false);

  const [isLeaveDialogOpen, setIsLeaveDialogOpen] =
    useState(false);

  // ===========================================================================
  // Retry
  // ===========================================================================

  const handleRetry = () => {
    void Promise.all([
      conversationQuery.refetch(),
      messagesQuery.refetch(),
    ]);
  };

  // ===========================================================================
  // Close Conversation
  // ===========================================================================

  const handleCloseConversation = async () => {
    await conversationOperations.closeConversationAsync({
      conversationPublicId: publicId,
    });

    setIsCloseDialogOpen(false);
  };

  // ===========================================================================
  // Add Participant
  // ===========================================================================

  const handleAddParticipant = async (payload: {
    readonly memberPublicId: string;
    readonly role: AdminMessagingParticipantRole;
  }) => {
    await participantOperations.addParticipantAsync({
      conversationPublicId: publicId,
      payload,
    });

    setIsAddDialogOpen(false);
  };

  // ===========================================================================
  // Mark Participant Read
  // ===========================================================================

  const handleMarkParticipantRead = async (
    participant: AdminMessagingParticipant,
  ) => {
    await participantOperations.markParticipantReadAsync({
      conversationPublicId: publicId,
      participantPublicId: participant.publicId,
    });
  };

  // ===========================================================================
  // Remove Participant
  // ===========================================================================

  const handleRequestRemoveParticipant = (
    participant: AdminMessagingParticipant,
  ) => {
    setSelectedParticipant(participant);
    setIsRemoveDialogOpen(true);
  };

  const handleRemoveParticipant = async () => {
    if (!selectedParticipant) {
      return;
    }

    await participantOperations.removeParticipantAsync({
      conversationPublicId: publicId,
      participantPublicId: selectedParticipant.publicId,
    });

    setIsRemoveDialogOpen(false);
    setSelectedParticipant(null);
  };

  // ===========================================================================
  // Leave Conversation
  // ===========================================================================

  const handleRequestLeaveConversation = (
    participant: AdminMessagingParticipant,
  ) => {
    setSelectedParticipant(participant);
    setIsLeaveDialogOpen(true);
  };

  const handleLeaveConversation = async () => {
    if (!selectedParticipant) {
      return;
    }

    await participantOperations.leaveConversationAsync({
      conversationPublicId: publicId,
      participantPublicId: selectedParticipant.publicId,
    });

    setIsLeaveDialogOpen(false);
    setSelectedParticipant(null);
  };

  // ===========================================================================
  // Loading State
  // ===========================================================================

  if (
    conversationQuery.isLoading ||
    messagesQuery.isLoading
  ) {
    return (
      <MessagingLoadingState
        variant="skeleton"
        rows={6}
        label="Loading conversation details..."
      />
    );
  }

  // ===========================================================================
  // Error State
  // ===========================================================================

  if (
    conversationQuery.isError ||
    messagesQuery.isError ||
    !conversationQuery.conversation
  ) {
    return (
      <div className="space-y-4">
        <MessagingErrorState
          title="Unable to load conversation"
          description="The conversation details or its messages could not be loaded. Please try again."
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

  const conversation = conversationQuery.conversation;

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <div className="space-y-6">
      {/* Conversation Operations */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-[var(--foreground)]">
            Conversation details
          </h1>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Manage this conversation and its participants.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setIsAddDialogOpen(true)}
            disabled={!conversation.isActive}
          >
            Add participant
          </Button>

          <MessagingConversationActionsMenu
            conversation={conversation}
            onClose={() => setIsCloseDialogOpen(true)}
          />
        </div>
      </div>

      {/* Conversation Details */}

      <MessagingConversationDetailsLayout
        conversation={conversation}
        messages={messagesQuery.messages}
        onMarkParticipantRead={handleMarkParticipantRead}
        onRemoveParticipant={handleRequestRemoveParticipant}
        onLeaveConversation={handleRequestLeaveConversation}
      />

      {/* Close Conversation Dialog */}

      <MessagingConversationCloseDialog
        open={isCloseDialogOpen}
        onOpenChange={setIsCloseDialogOpen}
        conversationPublicId={conversation.publicId}
        onConfirm={handleCloseConversation}
        isClosing={conversationOperations.isClosingConversation}
      />

      {/* Add Participant Dialog */}

      <MessagingParticipantAddDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAdd={handleAddParticipant}
        isAdding={participantOperations.isAddingParticipant}
      />

      {/* Participant Operation Dialogs */}

      {selectedParticipant && (
        <>
          <MessagingParticipantRemoveDialog
            open={isRemoveDialogOpen}
            onOpenChange={(open) => {
              setIsRemoveDialogOpen(open);

              if (!open) {
                setSelectedParticipant(null);
              }
            }}
            participantPublicId={selectedParticipant.publicId}
            onConfirm={handleRemoveParticipant}
            isRemoving={participantOperations.isRemovingParticipant}
          />

          <MessagingParticipantLeaveDialog
            open={isLeaveDialogOpen}
            onOpenChange={(open) => {
              setIsLeaveDialogOpen(open);

              if (!open) {
                setSelectedParticipant(null);
              }
            }}
            conversationPublicId={conversation.publicId}
            participantPublicId={selectedParticipant.publicId}
            onConfirm={handleLeaveConversation}
            isLeaving={participantOperations.isLeavingConversation}
          />
        </>
      )}
    </div>
  );
}
