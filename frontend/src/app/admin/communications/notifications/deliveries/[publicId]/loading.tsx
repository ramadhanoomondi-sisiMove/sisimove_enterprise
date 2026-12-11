
import {
  NotificationDeliveryTableSkeleton,
} from '@/components/admin/communications/notifications/deliveries/directory/NotificationDeliveryTableSkeleton';

// =============================================================================
// sisiMove — Admin Notification Delivery Details Loading State
// =============================================================================

export default function NotificationDeliveryDetailsLoading() {
  return (
    <div
      aria-label="Loading notification delivery details"
      aria-busy="true"
      className="space-y-6"
    >
      {/* ------------------------------------------------------------------- */}
      {/* Page Header Skeleton */}
      {/* ------------------------------------------------------------------- */}

      <div className="space-y-2">
        <div className="h-7 w-56 animate-pulse rounded-md bg-[var(--surface-secondary)]" />

        <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-[var(--surface-secondary)]" />
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Delivery Details Skeleton */}
      {/* ------------------------------------------------------------------- */}

      <NotificationDeliveryTableSkeleton rows={2} />
    </div>
  );
}
