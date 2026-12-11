
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render the notification directory table.
// - Display notification records.
// - Delegate row rendering to NotificationTableRow.
// - Forward notification lifecycle operations.
// - Provide an empty state when no notifications exist.
//
// -----------------------------------------------------------------------------

import type {
  AdminNotification,
} from '@/features/admin/communications/notifications';

import {
  NotificationTableRow,
} from './NotificationTableRow';

// =============================================================================
// Types
// =============================================================================

export interface NotificationTableProps {
  readonly notifications: AdminNotification[];

  readonly onSend?: (notification: AdminNotification) => void;

  readonly onMarkAsRead?: (notification: AdminNotification) => void;

  readonly onFail?: (notification: AdminNotification) => void;

  readonly onCancel?: (notification: AdminNotification) => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationTable({
  notifications,
  onSend,
  onMarkAsRead,
  onFail,
  onCancel,
}: NotificationTableProps) {
  // ---------------------------------------------------------------------------
  // Empty State
  // ---------------------------------------------------------------------------

  if (notifications.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No notifications found
        </h3>

        <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
          Notifications will appear here when they are created.
        </p>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1100px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--background-subtle)]">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Notification
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Content
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Recipient
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Type
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Priority
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Status
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Deliveries
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Created
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {notifications.map((notification) => (
              <NotificationTableRow
                key={notification.publicId}
                notification={notification}
                onSend={onSend}
                onMarkAsRead={onMarkAsRead}
                onFail={onFail}
                onCancel={onCancel}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NotificationTable;
