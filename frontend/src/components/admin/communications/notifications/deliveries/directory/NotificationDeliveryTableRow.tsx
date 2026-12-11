
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Admin Notification Delivery Table Row
// -----------------------------------------------------------------------------

import Link from 'next/link';

import type {
  AdminNotificationDelivery,
} from '@/features/admin/communications/notifications/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  NotificationDeliveryActionsMenu,
} from '@/components/admin/communications/notifications/operations/deliveries/NotificationDeliveryActionsMenu';

import {
  NotificationDate,
  NotificationPublicId,
} from '../../shared';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryTableRowItem
  extends AdminNotificationDelivery {
  readonly notificationPublicId: string;
  readonly notificationTitle: string;
  readonly recipientPublicId: string;
}

export interface NotificationDeliveryTableRowProps {
  readonly delivery: NotificationDeliveryTableRowItem;

  readonly onSend?: (delivery: NotificationDeliveryTableRowItem) => void;
  readonly onDeliver?: (delivery: NotificationDeliveryTableRowItem) => void;
  readonly onFail?: (delivery: NotificationDeliveryTableRowItem) => void;
  readonly onCancel?: (delivery: NotificationDeliveryTableRowItem) => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryTableRow({
  delivery,
  onSend,
  onDeliver,
  onFail,
  onCancel,
}: NotificationDeliveryTableRowProps) {
  const failureReason = delivery.failureReason?.trim();

  // ---------------------------------------------------------------------------
  // Lifecycle Operations
  // ---------------------------------------------------------------------------

  const handleSend = () => onSend?.(delivery);
  const handleDeliver = () => onDeliver?.(delivery);
  const handleFail = () => onFail?.(delivery);
  const handleCancel = () => onCancel?.(delivery);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">

      {/* Delivery Identity */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {delivery.channel}
          </p>

          <NotificationPublicId publicId={delivery.publicId} />
        </div>
      </td>

      {/* Parent Notification */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.NOTIFICATION(delivery.notificationPublicId)}
            className="block max-w-xs truncate text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
            title={delivery.notificationTitle}
          >
            {delivery.notificationTitle}
          </Link>

          <NotificationPublicId
            publicId={delivery.notificationPublicId}
          />
        </div>
      </td>

      {/* Recipient */}

      <td className="whitespace-nowrap px-4 py-4">
        <NotificationPublicId
          publicId={delivery.recipientPublicId}
        />
      </td>

      {/* Channel */}

      <td className="whitespace-nowrap px-4 py-4">
        <span className="inline-flex rounded-full bg-[var(--surface-secondary)] px-2.5 py-1 text-xs font-medium text-[var(--foreground-secondary)]">
          {delivery.channel}
        </span>
      </td>

      {/* Status */}

      <td className="whitespace-nowrap px-4 py-4">
        <span className="inline-flex rounded-full border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
          {delivery.status}
        </span>
      </td>

      {/* Provider Reference */}

      <td className="max-w-xs px-4 py-4">
        <p
          className="truncate text-sm text-[var(--foreground-secondary)]"
          title={delivery.providerReference || 'No provider reference'}
        >
          {delivery.providerReference || '—'}
        </p>
      </td>

      {/* Sent Date */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        {delivery.sentAt ? (
          <NotificationDate value={delivery.sentAt} />
        ) : (
          '—'
        )}
      </td>

      {/* Delivered Date */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        {delivery.deliveredAt ? (
          <NotificationDate value={delivery.deliveredAt} />
        ) : (
          '—'
        )}
      </td>

      {/* Failure Information */}

      <td className="max-w-xs px-4 py-4">
        <p
          className="truncate text-sm text-[var(--foreground-secondary)]"
          title={failureReason || 'No failure information'}
        >
          {failureReason || '—'}
        </p>
      </td>

      {/* Created Date */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <NotificationDate value={delivery.createdAt} />
      </td>

      {/* Operations */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <NotificationDeliveryActionsMenu
          onSend={onSend ? handleSend : undefined}
          onDeliver={onDeliver ? handleDeliver : undefined}
          onFail={onFail ? handleFail : undefined}
          onCancel={onCancel ? handleCancel : undefined}
        />
      </td>

    </tr>
  );
}

export default NotificationDeliveryTableRow;
