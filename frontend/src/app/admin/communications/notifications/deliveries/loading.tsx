
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Notification Deliveries Loading
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 *
 * - Display a loading state for the deliveries route.
 * - Preserve the directory's table structure while loading.
 *
 * -------------------------------------------------------------------------- */

import {
  NotificationDeliveryTableSkeleton,
} from '@/components/admin/communications/notifications/deliveries/directory/NotificationDeliveryTableSkeleton';

// =============================================================================
// Loading
// =============================================================================

export default function NotificationDeliveriesLoading() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-56 animate-pulse rounded-md bg-[var(--surface-secondary)]" />

        <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-[var(--surface-secondary)]" />
      </div>

      <div className="space-y-2">
        <div className="h-4 w-32 animate-pulse rounded-md bg-[var(--surface-secondary)]" />

        <div className="h-11 w-full animate-pulse rounded-lg bg-[var(--surface-secondary)]" />
      </div>

      <NotificationDeliveryTableSkeleton rows={5} />
    </div>
  );
}
