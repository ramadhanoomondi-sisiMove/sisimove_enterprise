
'use client';

import { useState } from 'react';

import type { FormEvent } from 'react';

import { Button, Dialog } from '@/components/ui';

import type {
  AdminUpdateNotificationPreferenceRequest,
} from '@/features/admin/communications/notifications';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceUpdateDialogProps {
  readonly open: boolean;
  readonly memberPublicId: string;
  readonly initialValues: AdminUpdateNotificationPreferenceRequest;
  readonly isPending?: boolean;
  readonly onSubmit: (
    preference: AdminUpdateNotificationPreferenceRequest,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Constants
// =============================================================================

const PREFERENCE_CATEGORIES = [
  {
    key: 'journeyEnabled',
    label: 'Journey notifications',
    description: 'Journey-related updates.',
  },
  {
    key: 'bookingEnabled',
    label: 'Booking notifications',
    description: 'Booking-related updates.',
  },
  {
    key: 'paymentEnabled',
    label: 'Payment notifications',
    description: 'Payment-related updates.',
  },
  {
    key: 'walletEnabled',
    label: 'Wallet notifications',
    description: 'Wallet-related updates.',
  },
  {
    key: 'trustEnabled',
    label: 'Trust notifications',
    description: 'Trust-related updates.',
  },
  {
    key: 'verificationEnabled',
    label: 'Verification notifications',
    description: 'Verification-related updates.',
  },
  {
    key: 'messageEnabled',
    label: 'Message notifications',
    description: 'Message-related updates.',
  },
  {
    key: 'supportEnabled',
    label: 'Support notifications',
    description: 'Support-related updates.',
  },
  {
    key: 'systemEnabled',
    label: 'System notifications',
    description: 'System-related updates.',
  },
] as const satisfies ReadonlyArray<{
  key: keyof AdminUpdateNotificationPreferenceRequest;
  label: string;
  description: string;
}>;

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceUpdateDialog({
  open,
  memberPublicId,
  initialValues,
  isPending = false,
  onSubmit,
  onClose,
}: NotificationPreferenceUpdateDialogProps) {
  const [preferences, setPreferences] =
    useState<AdminUpdateNotificationPreferenceRequest>(
      initialValues,
    );

  const enabledCount = Object.values(preferences).filter(
    Boolean,
  ).length;

  const handleToggle = (
    key: keyof AdminUpdateNotificationPreferenceRequest,
    checked: boolean,
  ) => {
    setPreferences((current) => ({
      ...current,
      [key]: checked,
    }));
  };

  const handleClose = () => {
    if (isPending) return;

    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isPending || !memberPublicId.trim()) return;

    onSubmit(preferences);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Update notification preferences"
      description="Choose which notification categories this member can receive."
      size="lg"
      closeOnBackdropClick={!isPending}
      closeOnEscape={!isPending}
      showCloseButton={!isPending}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="notification-preference-update-form"
            size="sm"
            disabled={isPending || !memberPublicId.trim()}
            loading={isPending}
          >
            Save preferences
          </Button>
        </div>
      }
    >
      <form
        id="notification-preference-update-form"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Member information */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3">
          <p className="text-xs text-[var(--foreground-secondary)]">
            Member public ID
          </p>

          <p className="mt-1 break-all text-sm font-medium text-[var(--foreground)]">
            {memberPublicId}
          </p>
        </div>

        {/* Preference summary */}
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Notification categories
          </h3>

          <span className="text-xs text-[var(--foreground-secondary)]">
            {enabledCount} of {PREFERENCE_CATEGORIES.length} enabled
          </span>
        </div>

        {/* Preference controls */}
        <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
          {PREFERENCE_CATEGORIES.map((category) => (
            <label
              key={category.key}
              className="flex cursor-pointer items-start justify-between gap-4 p-3"
            >
              <span className="min-w-0 space-y-1">
                <span className="block text-sm font-medium text-[var(--foreground)]">
                  {category.label}
                </span>

                <span className="block text-xs text-[var(--foreground-secondary)]">
                  {category.description}
                </span>
              </span>

              <input
                type="checkbox"
                checked={preferences[category.key]}
                onChange={(event) =>
                  handleToggle(
                    category.key,
                    event.target.checked,
                  )
                }
                disabled={isPending}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--primary)]"
              />
            </label>
          ))}
        </div>

        <p className="text-xs text-[var(--foreground-secondary)]">
          All nine preference values are submitted together when
          you save.
        </p>
      </form>
    </Dialog>
  );
}

export default NotificationPreferenceUpdateDialog;
