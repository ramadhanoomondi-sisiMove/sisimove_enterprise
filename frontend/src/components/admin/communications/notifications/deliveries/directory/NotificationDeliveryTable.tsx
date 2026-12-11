
'use client';

// -----------------------------------------------------------------------------
// SisiMove — Admin Notification Delivery Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render notification delivery records.
// - Preserve parent notification context.
// - Delegate row rendering and lifecycle operations.
// - Provide an empty state.
// - Keep table columns aligned with the delivery row.
//
// -----------------------------------------------------------------------------

import {
  NotificationDeliveryTableRow,
  type NotificationDeliveryTableRowItem,
} from './NotificationDeliveryTableRow';

// =============================================================================
// Types
// =============================================================================

export interface NotificationDeliveryTableProps {
  readonly deliveries: NotificationDeliveryTableRowItem[];

  readonly onSend?: (delivery: NotificationDeliveryTableRowItem) => void;
  readonly onDeliver?: (delivery: NotificationDeliveryTableRowItem) => void;
  readonly onFail?: (delivery: NotificationDeliveryTableRowItem) => void;
  readonly onCancel?: (delivery: NotificationDeliveryTableRowItem) => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationDeliveryTable({
  deliveries,
  onSend,
  onDeliver,
  onFail,
  onCancel,
}: NotificationDeliveryTableProps) {
  if (deliveries.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No notification deliveries found
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Delivery records will appear here when notifications have delivery
          attempts.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1400px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--background-subtle)]">
            <tr>
              {[
                'Delivery',
                'Notification',
                'Recipient',
                'Channel',
                'Status',
                'Provider Reference',
                'Sent',
                'Delivered',
                'Failure Reason',
                'Created',
                'Actions',
              ].map((heading) => (
                <th
                  key={heading}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {deliveries.map((delivery) => (
              <NotificationDeliveryTableRow
                key={delivery.publicId}
                delivery={delivery}
                onSend={onSend}
                onDeliver={onDeliver}
                onFail={onFail}
                onCancel={onCancel}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[var(--border)] px-4 py-3">
        <p className="text-xs text-[var(--foreground-secondary)]">
          Showing {deliveries.length.toLocaleString()} delivery
          {deliveries.length === 1 ? '' : ' records'}.
        </p>
      </div>
    </div>
  );
}

export default NotificationDeliveryTable;
