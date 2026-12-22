
'use client';

import { useState } from 'react';

import {
  NotificationDirectory,
} from '@/components/admin/communications/notifications/notifications/directory/NotificationDirectory';

import {
  NotificationCreateDialog,
} from '@/components/admin/communications/notifications/operations/notifications';

import {
  useAdminNotificationOperations,
} from '@/features/admin/communications/notifications/hooks';

import {
  useAuthentication,
} from '@/features/authentication/state';

import type {
  AdminCreateNotificationRequest,
} from '@/features/admin/communications/notifications/models';

// =============================================================================
// Admin Notification Directory Page
// =============================================================================

export default function AdminNotificationDirectoryPage() {
  // ---------------------------------------------------------------------------
  // Authentication
  // ---------------------------------------------------------------------------

  const {
    isAuthenticated,
    session,
  } = useAuthentication();

  const currentAdminPublicId =
    isAuthenticated
      ? session?.identityPublicId ?? ''
      : '';

  // ---------------------------------------------------------------------------
  // Create Dialog State
  // ---------------------------------------------------------------------------

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // ---------------------------------------------------------------------------
  // Notification Operations
  // ---------------------------------------------------------------------------

  const {
    create,
  } = useAdminNotificationOperations();

  // ---------------------------------------------------------------------------
  // Open Create Dialog
  // ---------------------------------------------------------------------------

  function handleOpenCreate(): void {
    create.mutation.reset();
    setIsCreateOpen(true);
  }

  // ---------------------------------------------------------------------------
  // Close Create Dialog
  // ---------------------------------------------------------------------------

  function handleCloseCreate(): void {
    if (create.isPending) return;

    setIsCreateOpen(false);
  }

  // ---------------------------------------------------------------------------
  // Create Notification
  // ---------------------------------------------------------------------------

  async function handleCreateNotification(
    request: AdminCreateNotificationRequest,
  ): Promise<void> {
    try {
      await create.mutateAsync(request);

      setIsCreateOpen(false);
    } catch {
      // The mutation retains its error state for display below.
    }
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <>
      <NotificationDirectory
        currentAdminPublicId={currentAdminPublicId}
        onCreate={handleOpenCreate}
      />

      {isCreateOpen && (
        <NotificationCreateDialog
          open={isCreateOpen}
          isPending={create.isPending}
          onSubmit={handleCreateNotification}
          onClose={handleCloseCreate}
        />
      )}

      {create.isError && (
        <div
          className="fixed bottom-5 right-5 z-50 max-w-md rounded-lg border border-[var(--danger)] bg-[var(--surface)] p-4 shadow-lg"
          role="alert"
        >
          <p className="text-sm font-medium text-[var(--danger)]">
            Unable to create notification
          </p>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            {create.error instanceof Error
              ? create.error.message
              : 'An unexpected error occurred while creating the notification.'}
          </p>
        </div>
      )}
    </>
  );
}
