
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one notification record.
// - Reuse shared Notification presentation components.
// - Provide navigation to the notification detail page.
// - Provide navigation to the notification deliveries directory.
// - Provide notification lifecycle operations.
// - Forward operation callbacks to NotificationActionsMenu.
// - Use canonical public identifiers.
// - Never expose internal database identifiers.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import type {
  AdminNotification,
} from '@/features/admin/communications/notifications';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  NotificationActionsMenu,
} from '@/components/admin/communications/notifications/operations/notifications/NotificationActionsMenu';

import {
  NotificationDate,
  NotificationPriorityBadge,
  NotificationPublicId,
  NotificationStatusBadge,
  NotificationTypeBadge,
} from '../../shared';

// =============================================================================
// Types
// =============================================================================

export interface NotificationTableRowProps {
  readonly notification: AdminNotification;

  readonly onSend?: (notification: AdminNotification) => void;

  readonly onMarkAsRead?: (notification: AdminNotification) => void;

  readonly onFail?: (notification: AdminNotification) => void;

  readonly onCancel?: (notification: AdminNotification) => void;
}

// =============================================================================
// Notification Table Row
// =============================================================================

export function NotificationTableRow({
  notification,
  onSend,
  onMarkAsRead,
  onFail,
  onCancel,
}: NotificationTableRowProps) {
  const router = useRouter();

  // ---------------------------------------------------------------------------
  // Content Preview
  // ---------------------------------------------------------------------------

  const contentPreview =
    notification.body?.trim() || 'No notification content';

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  const handleView = () => {
    router.push(
      ADMIN_ROUTES.NOTIFICATION(notification.publicId),
    );
  };

  // ---------------------------------------------------------------------------
  // Lifecycle Operations
  // ---------------------------------------------------------------------------

  const handleSend = () => {
    onSend?.(notification);
  };

  const handleMarkAsRead = () => {
    onMarkAsRead?.(notification);
  };

  const handleFail = () => {
    onFail?.(notification);
  };

  const handleCancel = () => {
    onCancel?.(notification);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">

      {/* Notification Identity */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.NOTIFICATION(notification.publicId)}
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            {notification.title}
          </Link>

          <NotificationPublicId
            publicId={notification.publicId}
          />
        </div>
      </td>

      {/* Notification Content */}

      <td className="max-w-xs px-4 py-4">
        <p
          className="truncate text-sm text-[var(--foreground-secondary)]"
          title={contentPreview}
        >
          {contentPreview}
        </p>
      </td>

      {/* Recipient Reference */}

      <td className="whitespace-nowrap px-4 py-4">
        <NotificationPublicId
          publicId={notification.recipientPublicId}
        />
      </td>

      {/* Notification Type */}

      <td className="whitespace-nowrap px-4 py-4">
        <NotificationTypeBadge
          type={notification.type}
        />
      </td>

      {/* Notification Priority */}

      <td className="whitespace-nowrap px-4 py-4">
        <NotificationPriorityBadge
          priority={notification.priority}
        />
      </td>

      {/* Notification Status */}

      <td className="whitespace-nowrap px-4 py-4">
        <NotificationStatusBadge
          status={notification.status}
        />
      </td>

      {/* Delivery Count */}

      <td className="whitespace-nowrap px-4 py-4">
        <Link
          href={ADMIN_ROUTES.NOTIFICATION_DELIVERIES}
          className="text-sm font-semibold text-[var(--brand)] transition-colors hover:underline"
        >
          {notification.deliveryCount}
        </Link>
      </td>

      {/* Created Date */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <NotificationDate
          value={notification.createdAt}
        />
      </td>

      {/* Operations */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <NotificationActionsMenu
          onView={handleView}
          onSend={onSend ? handleSend : undefined}
          onMarkAsRead={
            onMarkAsRead ? handleMarkAsRead : undefined
          }
          onFail={onFail ? handleFail : undefined}
          onCancel={onCancel ? handleCancel : undefined}
        />
      </td>

    </tr>
  );
}

export default NotificationTableRow;
