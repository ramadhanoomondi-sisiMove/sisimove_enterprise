
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Delivery Details Page
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Read the delivery public ID from the route.
// - Retrieve notifications and their nested delivery records.
// - Locate the requested delivery.
// - Preserve parent notification and recipient context.
// - Render NotificationDeliveryDetails.
// - Handle loading, error and not-found states.
//
// -----------------------------------------------------------------------------

import {
  useParams,
} from 'next/navigation';

import {
  useAdminNotifications,
} from '@/features/admin/communications/notifications/hooks';

import {
  NotificationDeliveryDetails,
} from '@/components/admin/communications/notifications/deliveries/details';

import {
  NotificationDeliveryTableSkeleton,
} from '@/components/admin/communications/notifications/deliveries/directory/NotificationDeliveryTableSkeleton';

// =============================================================================
// Component
// =============================================================================

export default function NotificationDeliveryDetailsPage() {
  // ---------------------------------------------------------------------------
  // Route Parameters
  // ---------------------------------------------------------------------------

  const params = useParams<{ publicId: string }>();

  const deliveryPublicId = params.publicId?.trim() ?? '';

  // ---------------------------------------------------------------------------
  // Notifications Query
  // ---------------------------------------------------------------------------

  const {
    notifications,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminNotifications();

  // ---------------------------------------------------------------------------
  // Locate Delivery and Parent Notification
  // ---------------------------------------------------------------------------

  const deliveryContext = deliveryPublicId
    ? notifications.reduce<{
        delivery: (typeof notifications)[number]['deliveries'][number];
        notificationPublicId: string;
        notificationTitle: string;
        recipientPublicId: string;
      } | null>((found, notification) => {
        if (found) {
          return found;
        }

        const delivery = notification.deliveries.find(
          (item) => item.publicId === deliveryPublicId,
        );

        if (!delivery) {
          return null;
        }

        return {
          delivery,
          notificationPublicId: notification.publicId,
          notificationTitle: notification.title,
          recipientPublicId: notification.recipientPublicId,
        };
      }, null)
    : null;

  // ---------------------------------------------------------------------------
  // Loading State
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="h-7 w-56 animate-pulse rounded-md bg-[var(--surface-secondary)]" />

          <div className="h-4 w-80 max-w-full animate-pulse rounded-md bg-[var(--surface-secondary)]" />
        </div>

        <NotificationDeliveryTableSkeleton rows={2} />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Error State
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <div
        role="alert"
        className="rounded-xl border border-[var(--danger)]/30 bg-[var(--surface)] px-5 py-6"
      >
        <h2 className="text-base font-semibold text-[var(--danger)]">
          Unable to load delivery details
        </h2>

        <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
          {error?.message ||
            'An unexpected error occurred while retrieving notification deliveries.'}
        </p>

        <button
          type="button"
          onClick={() => {
            void refetch();
          }}
          className="mt-4 text-sm font-semibold text-[var(--brand)] hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Not Found State
  // ---------------------------------------------------------------------------

  if (!deliveryContext) {
    return (
      <div
        role="status"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center"
      >
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          Notification delivery not found
        </h2>

        <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
          No delivery record matching this public ID was found.
        </p>

        <p className="mt-3 break-all font-mono text-xs text-[var(--foreground-secondary)]">
          {deliveryPublicId || 'Missing delivery public ID'}
        </p>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Render Details
  // ---------------------------------------------------------------------------

  return (
    <NotificationDeliveryDetails
      delivery={deliveryContext.delivery}
      notificationPublicId={deliveryContext.notificationPublicId}
      notificationTitle={deliveryContext.notificationTitle}
      recipientPublicId={deliveryContext.recipientPublicId}
    />
  );
}
