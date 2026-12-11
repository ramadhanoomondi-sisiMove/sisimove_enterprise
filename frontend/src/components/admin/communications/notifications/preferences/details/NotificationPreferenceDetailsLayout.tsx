
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Details Layout
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Display the complete notification preference record.
// - Present preference identity and member information.
// - Display the nine notification category settings in read-only mode.
// - Manage the update confirmation dialog.
// - Display operation feedback.
// - Delegate persistence and mutation logic to the parent page.
//
// -----------------------------------------------------------------------------

import { useState } from 'react';

import type {
  AdminNotificationPreference,
  AdminUpdateNotificationPreferenceRequest,
} from '@/features/admin/communications/notifications/models';

import { Button } from '@/components/ui';

import {
  NotificationPreferenceUpdateDialog,
} from '@/components/admin/communications/notifications/operations';

import { cn } from '@/foundation/utils/cn';

import { NotificationPreferenceAuditInformation } from './NotificationPreferenceAuditInformation';
import { NotificationPreferenceIdentityPanel } from './NotificationPreferenceIdentityPanel';
import { NotificationPreferenceInformation } from './NotificationPreferenceInformation';
import { NotificationPreferenceMemberPanel } from './NotificationPreferenceMemberPanel';
import { NotificationPreferenceSummary } from './NotificationPreferenceSummary';

import {
  NotificationPreferenceSettings,
} from '../settings';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceOperationFeedback {
  readonly status: 'success' | 'error';
  readonly title: string;
  readonly description: string;
}

export interface NotificationPreferenceDetailsLayoutProps {
  readonly preference: AdminNotificationPreference;
  readonly className?: string;

  readonly onUpdate: (
    preferencePublicId: string,
    request: AdminUpdateNotificationPreferenceRequest,
  ) => void;

  readonly isUpdating?: boolean;

  readonly feedback?: NotificationPreferenceOperationFeedback | null;
  readonly onDismissFeedback?: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceDetailsLayout({
  preference,
  className,
  onUpdate,
  isUpdating = false,
  feedback,
  onDismissFeedback,
}: NotificationPreferenceDetailsLayoutProps) {
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] =
    useState(false);

  const preferencePublicId = preference.publicId;
  const memberPublicId = preference.memberPublicId;

  // ===========================================================================
  // Current preference values
  // ===========================================================================

  const initialValues: AdminUpdateNotificationPreferenceRequest = {
    journeyEnabled: preference.journeyEnabled,
    bookingEnabled: preference.bookingEnabled,
    paymentEnabled: preference.paymentEnabled,
    walletEnabled: preference.walletEnabled,
    trustEnabled: preference.trustEnabled,
    verificationEnabled: preference.verificationEnabled,
    messageEnabled: preference.messageEnabled,
    supportEnabled: preference.supportEnabled,
    systemEnabled: preference.systemEnabled,
  };

  // ===========================================================================
  // Handlers
  // ===========================================================================

  const handleOpenUpdateDialog = () => {
    if (isUpdating) return;

    setIsUpdateDialogOpen(true);
  };

  const handleCloseUpdateDialog = () => {
    if (isUpdating) return;

    setIsUpdateDialogOpen(false);
  };

  const handleUpdate = (
    request: AdminUpdateNotificationPreferenceRequest,
  ) => {
    if (isUpdating) return;

    onUpdate(preferencePublicId, request);
  };

  const handleDismissFeedback = () => {
    onDismissFeedback?.();
  };

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <div className={cn('space-y-6', className)}>

      {/* ------------------------------------------------------------------ */}
      {/* Operation feedback                                                  */}
      {/* ------------------------------------------------------------------ */}

      {feedback && (
        <section
          role={feedback.status === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={cn(
            'flex items-start justify-between gap-4 rounded-xl border p-4',
            feedback.status === 'success'
              ? 'border-[var(--success)]/30 bg-[var(--success)]/5'
              : 'border-[var(--danger)]/30 bg-[var(--danger)]/5',
          )}
        >
          <div className="min-w-0 space-y-1">
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              {feedback.title}
            </h3>

            <p className="text-sm text-[var(--foreground-secondary)]">
              {feedback.description}
            </p>
          </div>

          {onDismissFeedback && (
            <button
              type="button"
              onClick={handleDismissFeedback}
              aria-label="Dismiss operation feedback"
              className="
                shrink-0 rounded-md p-1
                text-[var(--foreground-secondary)]
                transition-colors
                hover:bg-[var(--background-subtle)]
                hover:text-[var(--foreground)]
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-[var(--primary)]
              "
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          )}
        </section>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Identity and actions                                                */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-6 xl:grid-cols-2">
          <NotificationPreferenceIdentityPanel
            publicId={preferencePublicId}
          />

          <NotificationPreferenceMemberPanel
            memberPublicId={memberPublicId}
          />
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isUpdating}
          onClick={handleOpenUpdateDialog}
          className="self-end sm:self-start"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-4 w-4"
          >
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
          </svg>

          Edit preferences
        </Button>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Preference information                                              */}
      {/* ------------------------------------------------------------------ */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <NotificationPreferenceSummary
          preference={preference}
        />

        <NotificationPreferenceInformation
          preference={preference}
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Notification category preferences                                   */}
      {/* ------------------------------------------------------------------ */}

      <NotificationPreferenceSettings
        preferences={{
          JOURNEY: preference.journeyEnabled,
          BOOKING: preference.bookingEnabled,
          PAYMENT: preference.paymentEnabled,
          WALLET: preference.walletEnabled,
          TRUST: preference.trustEnabled,
          VERIFICATION: preference.verificationEnabled,
          MESSAGE: preference.messageEnabled,
          SUPPORT: preference.supportEnabled,
          SYSTEM: preference.systemEnabled,
        }}
        onChange={() => undefined}
        disabled
      />

      {/* ------------------------------------------------------------------ */}
      {/* Audit information                                                   */}
      {/* ------------------------------------------------------------------ */}

      <NotificationPreferenceAuditInformation
        createdAt={preference.createdAt}
        updatedAt={preference.updatedAt}
      />

      {/* ------------------------------------------------------------------ */}
      {/* Update preferences dialog                                           */}
      {/* ------------------------------------------------------------------ */}

      <NotificationPreferenceUpdateDialog
        open={isUpdateDialogOpen}
        memberPublicId={memberPublicId}
        initialValues={initialValues}
        isPending={isUpdating}
        onSubmit={handleUpdate}
        onClose={handleCloseUpdateDialog}
      />
    </div>
  );
}

export default NotificationPreferenceDetailsLayout;
