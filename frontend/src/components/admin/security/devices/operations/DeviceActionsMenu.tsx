
'use client';

import Link from 'next/link';
import { useState } from 'react';

import { Button } from '@/components/ui';

import type {
  AdminDevice,
} from '@/features/admin/security/devices/models';

import {
  AdminDeviceOperation,
  AdminDeviceStatus,
  AdminDeviceTrustLevel,
} from '@/features/admin/security/devices/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  DeviceOperationFeedback,
  type DeviceOperationFeedbackModel,
} from './DeviceOperationFeedback';

import {
  DeviceRevokeDialog,
} from './DeviceRevokeDialog';

import {
  DeviceTrustDialog,
} from './DeviceTrustDialog';

type DeviceActionDialog =
  | 'trust'
  | 'revoke'
  | null;

export interface DeviceActionsMenuProps {
  readonly device: AdminDevice;

  /**
   * Connects to useAdminDeviceOperations().trustDeviceAsync().
   * Resolves only after the mutation completes.
   */
  readonly onTrust: () => Promise<unknown>;

  /**
   * Connects to useAdminDeviceOperations().revokeDeviceAsync().
   * Resolves only after the mutation completes.
   */
  readonly onRevoke: () => Promise<unknown>;

  /**
   * Disables all actions from the parent component.
   */
  readonly disabled?: boolean;

  /**
   * Optional callback after a successful operation.
   */
  readonly onOperationSuccess?: () => void;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return 'The device operation could not be completed. Please try again.';
}

export function DeviceActionsMenu({
  device,
  onTrust,
  onRevoke,
  disabled = false,
  onOperationSuccess,
}: DeviceActionsMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeDialog, setActiveDialog] =
    useState<DeviceActionDialog>(null);

  const [isPending, setIsPending] = useState(false);

  const [feedback, setFeedback] =
    useState<DeviceOperationFeedbackModel | null>(null);

  const actionsDisabled = disabled || isPending;

  const isActive =
    device.status === AdminDeviceStatus.ACTIVE;

  const isTrusted =
    device.trustLevel === AdminDeviceTrustLevel.TRUSTED;

  const canTrust =
    isActive && !isTrusted;

  const canRevoke = isActive;

  const closeDialog = () => {
    if (actionsDisabled) {
      return;
    }

    setActiveDialog(null);
  };

  const openDialog = (
    dialog: Exclude<DeviceActionDialog, null>,
  ) => {
    if (actionsDisabled) {
      return;
    }

    setFeedback(null);
    setMenuOpen(false);
    setActiveDialog(dialog);
  };

  const runOperation = async (
    operation: AdminDeviceOperation,
    callback: () => Promise<unknown>,
  ) => {
    if (actionsDisabled) {
      return;
    }

    setIsPending(true);
    setFeedback(null);

    try {
      await callback();

      setActiveDialog(null);

      setFeedback({
        state: 'success',
        operation,
        message:
          operation === AdminDeviceOperation.TRUST
            ? 'The device has been marked as trusted.'
            : 'The device has been revoked.',
      });

      onOperationSuccess?.();
    } catch (error) {
      setFeedback({
        state: 'error',
        operation,
        message: getErrorMessage(error),
      });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="relative inline-flex">
      {/* Actions trigger */}
      <Button
        variant="outline"
        size="sm"
        disabled={actionsDisabled}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((current) => !current)}
      >
        Actions

        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path
            d="m5.5 7.5 4.5 4.5 4.5-4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Button>

      {/* Dropdown menu */}
      {menuOpen && (
        <>
          <button
            type="button"
            aria-label="Close actions menu"
            className="fixed inset-0 z-20 cursor-default"
            onClick={() => setMenuOpen(false)}
          />

          <div
            role="menu"
            aria-label="Device actions"
            className="absolute right-0 top-full z-30 mt-2 min-w-48 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-lg)]"
          >
            <Link
              href={ADMIN_ROUTES.DEVICE(device.publicId)}
              role="menuitem"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-10 items-center rounded px-3 text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--background-muted)]"
            >
              View device
            </Link>

            {canTrust && (
              <button
                type="button"
                role="menuitem"
                disabled={actionsDisabled}
                onClick={() => openDialog('trust')}
                className="flex min-h-10 w-full items-center rounded px-3 text-left text-sm text-[var(--foreground)] transition-colors hover:bg-[var(--background-muted)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Trust device
              </button>
            )}

            {canRevoke && (
              <button
                type="button"
                role="menuitem"
                disabled={actionsDisabled}
                onClick={() => openDialog('revoke')}
                className="flex min-h-10 w-full items-center rounded px-3 text-left text-sm text-[var(--danger)] transition-colors hover:bg-[var(--danger-soft)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Revoke device
              </button>
            )}

            {!canTrust && !canRevoke && (
              <p className="px-3 py-2 text-xs text-[var(--foreground-muted)]">
                No lifecycle actions available.
              </p>
            )}
          </div>
        </>
      )}

      {/* Operation feedback */}
      <DeviceOperationFeedback
        feedback={feedback}
        onDismiss={() => setFeedback(null)}
      />

      {/* Trust confirmation */}
      <DeviceTrustDialog
        device={device}
        open={activeDialog === 'trust'}
        isPending={isPending}
        onClose={closeDialog}
        onConfirm={() => {
          void runOperation(
            AdminDeviceOperation.TRUST,
            onTrust,
          );
        }}
      />

      {/* Revoke confirmation */}
      <DeviceRevokeDialog
        device={device}
        open={activeDialog === 'revoke'}
        isPending={isPending}
        onClose={closeDialog}
        onConfirm={() => {
          void runOperation(
            AdminDeviceOperation.REVOKE,
            onRevoke,
          );
        }}
      />
    </div>
  );
}
