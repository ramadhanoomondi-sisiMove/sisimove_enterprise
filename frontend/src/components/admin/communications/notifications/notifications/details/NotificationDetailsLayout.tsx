
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Details Layout
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type { AdminNotification } from '@/features/admin/communications/notifications/models/admin-notification.model';

import { cn } from '@/foundation/utils/cn';

import {
  NotificationActionsMenu,
  NotificationSendDialog,
  NotificationReadDialog,
  NotificationFailDialog,
  NotificationCancelDialog,
  NotificationOperationFeedback,
} from '@/components/admin/communications/notifications/operations';

import type {
  NotificationOperationFeedbackStatus,
} from '@/components/admin/communications/notifications/operations/NotificationOperationFeedback';

import { NotificationAuditInformation } from './NotificationAuditInformation';
import { NotificationContentPanel } from './NotificationContentPanel';
import { NotificationDeliveryPanel } from './NotificationDeliveryPanel';
import { NotificationEventPanel } from './NotificationEventPanel';
import { NotificationIdentityPanel } from './NotificationIdentityPanel';
import { NotificationInformation } from './NotificationInformation';
import { NotificationLifecyclePanel } from './NotificationLifecyclePanel';
import { NotificationRecipientPanel } from './NotificationRecipientPanel';
import { NotificationReferencePanel } from './NotificationReferencePanel';

// =============================================================================
// Types
// =============================================================================

export interface NotificationOperationFeedbackState {
  readonly status: NotificationOperationFeedbackStatus;
  readonly title: string;
  readonly description: string;
}

export interface NotificationDetailsLayoutProps {
  readonly notification: AdminNotification;
  readonly className?: string;

  readonly onSend: (notificationPublicId: string) => void;
  readonly onMarkAsRead: (notificationPublicId: string) => void;
  readonly onFail: (
    notificationPublicId: string,
    failureReason: string,
  ) => void;
  readonly onCancel: (notificationPublicId: string) => void;

  readonly isSending?: boolean;
  readonly isMarkingAsRead?: boolean;
  readonly isFailing?: boolean;
  readonly isCancelling?: boolean;

  readonly feedback?: NotificationOperationFeedbackState | null;
  readonly onDismissFeedback?: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDetailsLayout({
  notification,
  className,
  onSend,
  onMarkAsRead,
  onFail,
  onCancel,
  isSending = false,
  isMarkingAsRead = false,
  isFailing = false,
  isCancelling = false,
  feedback,
  onDismissFeedback,
}: NotificationDetailsLayoutProps) {
  const [activeDialog, setActiveDialog] = useState<
    'send' | 'read' | 'fail' | 'cancel' | null
  >(null);

  const notificationPublicId = notification.publicId;
  const notificationTitle = notification.title;

  const isAnyOperationPending =
    isSending ||
    isMarkingAsRead ||
    isFailing ||
    isCancelling;

  const canSend =
    notification.status === 'PENDING' &&
    !isAnyOperationPending;

  const canMarkAsRead =
    notification.status === 'SENT' &&
    !isAnyOperationPending;

  const canFail =
    (notification.status === 'PENDING' ||
      notification.status === 'SENT') &&
    !isAnyOperationPending;

  const canCancel =
    (notification.status === 'PENDING' ||
      notification.status === 'SENT') &&
    !isAnyOperationPending;

  const closeDialog = () => {
    if (isAnyOperationPending) return;

    setActiveDialog(null);
  };

  return (
    <div className={cn('space-y-6', className)}>
      {/* ------------------------------------------------------------------ */}
      {/* Operation feedback                                                 */}
      {/* ------------------------------------------------------------------ */}

      {feedback && (
        <NotificationOperationFeedback
          status={feedback.status}
          title={feedback.title}
          description={feedback.description}
          onDismiss={onDismissFeedback}
        />
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Identity and actions                                                */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1">
          <NotificationIdentityPanel
            notification={notification}
          />
        </div>

        <NotificationActionsMenu
          className="self-end sm:self-start"
          onSend={
            canSend
              ? () => setActiveDialog('send')
              : undefined
          }
          onMarkAsRead={
            canMarkAsRead
              ? () => setActiveDialog('read')
              : undefined
          }
          onFail={
            canFail
              ? () => setActiveDialog('fail')
              : undefined
          }
          onCancel={
            canCancel
              ? () => setActiveDialog('cancel')
              : undefined
          }
          isSending={isSending}
          isMarkingAsRead={isMarkingAsRead}
          isFailing={isFailing}
          isCancelling={isCancelling}
          disabled={isAnyOperationPending}
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Notification information                                            */}
      {/* ------------------------------------------------------------------ */}

      <NotificationInformation
        notification={notification}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Notification detail panels                                          */}
      {/* ------------------------------------------------------------------ */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <NotificationContentPanel
          notification={notification}
        />

        <NotificationRecipientPanel
          notification={notification}
        />

        <NotificationReferencePanel
          notification={notification}
        />

        <NotificationEventPanel
          notification={notification}
        />

        <NotificationLifecyclePanel
          notification={notification}
        />

        <NotificationDeliveryPanel
          notification={notification}
        />

        <NotificationAuditInformation
          notification={notification}
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Send confirmation                                                   */}
      {/* ------------------------------------------------------------------ */}

      <NotificationSendDialog
        open={activeDialog === 'send'}
        notificationPublicId={notificationPublicId}
        notificationTitle={notificationTitle}
        isPending={isSending}
        onConfirm={onSend}
        onClose={closeDialog}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Mark as read confirmation                                           */}
      {/* ------------------------------------------------------------------ */}

      <NotificationReadDialog
        open={activeDialog === 'read'}
        notificationPublicId={notificationPublicId}
        notificationTitle={notificationTitle}
        isPending={isMarkingAsRead}
        onConfirm={onMarkAsRead}
        onClose={closeDialog}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Failure dialog                                                      */}
      {/* ------------------------------------------------------------------ */}

      <NotificationFailDialog
        open={activeDialog === 'fail'}
        notificationPublicId={notificationPublicId}
        notificationTitle={notificationTitle}
        isPending={isFailing}
        onConfirm={onFail}
        onClose={closeDialog}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Cancellation dialog                                                */}
      {/* ------------------------------------------------------------------ */}

      <NotificationCancelDialog
        open={activeDialog === 'cancel'}
        notificationPublicId={notificationPublicId}
        notificationTitle={notificationTitle}
        isPending={isCancelling}
        onConfirm={onCancel}
        onClose={closeDialog}
      />
    </div>
  );
}

export default NotificationDetailsLayout;
