
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Details Page
// -----------------------------------------------------------------------------

import { useState } from 'react';

import { useParams } from 'next/navigation';

import type {
  AdminUpdateNotificationPreferenceRequest,
} from '@/features/admin/communications/notifications/models';

import {
  useAdminNotificationPreference,
  useAdminNotificationPreferenceOperations,
} from '@/features/admin/communications/notifications/hooks';

import {
  NotificationPreferenceDetailsLayout,
} from '@/components/admin/communications/notifications/preferences/details/NotificationPreferenceDetailsLayout';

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

export default function AdminNotificationPreferenceDetailsPage() {
  const params = useParams<{ publicId: string }>();
  const publicId = params.publicId?.trim();

  const [feedback, setFeedback] =
    useState<OperationFeedback | null>(null);

  // ===========================================================================
  // Preference query
  // ===========================================================================

  const {
    preference,
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminNotificationPreference(publicId);

  // ===========================================================================
  // Preference operations
  // ===========================================================================

  const {
    update,
  } = useAdminNotificationPreferenceOperations();

  // ===========================================================================
  // Update handler
  // ===========================================================================

  const handleUpdate = async (
    preferencePublicId: string,
    request: AdminUpdateNotificationPreferenceRequest,
  ) => {
    try {
      await update.mutateAsync({
        preferencePublicId,
        request,
      });

      setFeedback({
        status: 'success',
        title: 'Notification preferences updated',
        description:
          'The member notification preferences were successfully updated.',
      });

      await refetch();
    } catch (operationError) {
      setFeedback({
        status: 'error',
        title: 'Preference update failed',
        description:
          operationError instanceof Error
            ? operationError.message
            : 'An unexpected error occurred while updating notification preferences.',
      });
    }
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
          Loading notification preference details...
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
            Unable to load notification preferences
          </h2>

          <p className="text-sm text-muted-foreground">
            {error?.message ??
              'An unexpected error occurred while retrieving this notification preference.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refetch()}
          className="
            rounded-[var(--radius-md)]
            bg-[var(--brand)]
            px-4 py-2
            text-sm font-medium text-white
            transition-opacity
            hover:opacity-90
          "
        >
          Try again
        </button>
      </section>
    );
  }

  // ===========================================================================
  // Not Found
  // ===========================================================================

  if (!preference) {
    return (
      <section
        className="rounded-[var(--radius-md)] border border-[var(--border)] p-6"
        role="status"
      >
        <h2 className="text-base font-semibold text-foreground">
          Notification preferences not found
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          No notification preference record was found with the
          supplied public ID.
        </p>
      </section>
    );
  }

  // ===========================================================================
  // Details
  // ===========================================================================

  return (
    <NotificationPreferenceDetailsLayout
      preference={preference}
      onUpdate={handleUpdate}
      isUpdating={update.isPending}
      feedback={feedback}
      onDismissFeedback={() => setFeedback(null)}
    />
  );
}
