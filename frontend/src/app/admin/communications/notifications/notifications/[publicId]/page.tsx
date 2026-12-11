
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Details Page
// -----------------------------------------------------------------------------

import { useState } from 'react';

import { useParams } from 'next/navigation';

import {
  useAdminNotification,
  useAdminNotificationOperations,
} from '@/features/admin/communications/notifications/hooks';

import {
  NotificationDetailsLayout,
} from '@/components/admin/communications/notifications/notifications/details';

// =============================================================================
// Types
// =============================================================================

type OperationFeedback = {
  readonly status: 'success' | 'error';
  readonly title: string;
  readonly description: string;
};

// =============================================================================
// Page
// =============================================================================

export default function AdminNotificationDetailsPage() {
  const params = useParams<{ publicId: string }>();
  const publicId = params.publicId?.trim();

  const [feedback, setFeedback] =
    useState<OperationFeedback | null>(null);

  const {
    notification,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminNotification(publicId);

  const {
    send,
    markAsRead,
    fail,
    cancel,
  } = useAdminNotificationOperations();

  // ===========================================================================
  // Operation handlers
  // ===========================================================================

  const handleOperation = async (
    operation: () => Promise<unknown>,
    successTitle: string,
    successDescription: string,
  ) => {
    try {
      await operation();

      setFeedback({
        status: 'success',
        title: successTitle,
        description: successDescription,
      });

      await refetch();
    } catch (operationError) {
      setFeedback({
        status: 'error',
        title: 'Operation failed',
        description:
          operationError instanceof Error
            ? operationError.message
            : 'An unexpected error occurred while processing the operation.',
      });
    }
  };

  const handleSend = async (notificationPublicId: string) => {
    await handleOperation(
      () => send.mutateAsync(notificationPublicId),
      'Notification sent',
      'The notification send operation completed successfully.',
    );
  };

  const handleMarkAsRead = async (
    notificationPublicId: string,
  ) => {
    await handleOperation(
      () => markAsRead.mutateAsync(notificationPublicId),
      'Notification marked as read',
      'The notification was successfully marked as read.',
    );
  };

  const handleFail = async (
    notificationPublicId: string,
    failureReason: string,
  ) => {
    await handleOperation(
      () =>
        fail.mutateAsync({
          notificationPublicId,
          request: {
            failureReason,
          },
        }),
      'Notification marked as failed',
      'The notification was successfully marked as failed.',
    );
  };

  const handleCancel = async (
    notificationPublicId: string,
  ) => {
    await handleOperation(
      () => cancel.mutateAsync(notificationPublicId),
      'Notification cancelled',
      'The notification cancellation operation completed successfully.',
    );
  };

  // ===========================================================================
  // Loading
  // ===========================================================================

  if (isLoading) {
    return (
      <div
        className="flex min-h-[240px] items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm text-muted-foreground">
          Loading notification details...
        </p>
      </div>
    );
  }

  // ===========================================================================
  // Error
  // ===========================================================================

  if (isError) {
    return (
      <section
        className="space-y-4 rounded-[var(--radius-md)] border border-[var(--border)] p-6"
        role="alert"
      >
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-foreground">
            Unable to load notification
          </h2>

          <p className="text-sm text-muted-foreground">
            {error?.message ??
              'An unexpected error occurred while retrieving this notification.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refetch()}
          className="rounded-[var(--radius-md)] bg-[var(--brand)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
        >
          Try again
        </button>
      </section>
    );
  }

  // ===========================================================================
  // Not Found
  // ===========================================================================

  if (!notification) {
    return (
      <section
        className="rounded-[var(--radius-md)] border border-[var(--border)] p-6"
        role="status"
      >
        <h2 className="text-base font-semibold text-foreground">
          Notification not found
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          No notification was found with the supplied public ID.
        </p>
      </section>
    );
  }

  // ===========================================================================
  // Details
  // ===========================================================================

  return (
    <NotificationDetailsLayout
      notification={notification}
      onSend={handleSend}
      onMarkAsRead={handleMarkAsRead}
      onFail={handleFail}
      onCancel={handleCancel}
      isSending={send.isPending}
      isMarkingAsRead={markAsRead.isPending}
      isFailing={fail.isPending}
      isCancelling={cancel.isPending}
      feedback={feedback}
      onDismissFeedback={() => setFeedback(null)}
    />
  );
}
