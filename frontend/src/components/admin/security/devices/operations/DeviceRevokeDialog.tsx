'use client';

import { Badge } from '@/components/ui';

import type {
  AdminDevice,
} from '@/features/admin/security/devices/models';

import {
  DeviceOperationConfirmation,
} from './DeviceOperationConfirmation';

export interface DeviceRevokeDialogProps {
  readonly device: AdminDevice;
  readonly open: boolean;
  readonly isPending?: boolean;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
}

export function DeviceRevokeDialog({
  device,
  open,
  isPending = false,
  onConfirm,
  onClose,
}: DeviceRevokeDialogProps) {
  const deviceLabel =
    device.name?.trim() ||
    device.platform?.trim() ||
    device.deviceType;

  return (
    <DeviceOperationConfirmation
      open={open}
      title="Revoke this device?"
      description="This is a security-sensitive action. Confirm that this device should no longer remain active."
      confirmLabel="Revoke device"
      confirmVariant="danger"
      isPending={isPending}
      onConfirm={onConfirm}
      onClose={onClose}
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--danger)]/20 bg-[var(--danger-soft)] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {deviceLabel}
          </p>

          <Badge variant="danger" size="sm">
            {device.status}
          </Badge>
        </div>

        <p className="mt-1 break-all text-xs text-[var(--foreground-muted)]">
          {device.publicId}
        </p>
      </div>

      <div className="space-y-2 text-sm leading-6 text-[var(--foreground-secondary)]">
        <p>
          Revocation changes the device lifecycle status to revoked.
          The application/domain layer remains responsible for enforcing
          the applicable device lifecycle and security policies.
        </p>

        <p className="font-medium text-[var(--danger)]">
          This action should only be performed when you intend to revoke
          this device.
        </p>
      </div>
    </DeviceOperationConfirmation>
  );
}