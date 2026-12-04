'use client';

import { Badge } from '@/components/ui';

import type {
  AdminDevice,
} from '@/features/admin/security/devices/models';

import {
  DeviceOperationConfirmation,
} from './DeviceOperationConfirmation';

export interface DeviceTrustDialogProps {
  readonly device: AdminDevice;
  readonly open: boolean;
  readonly isPending?: boolean;
  readonly onConfirm: () => void;
  readonly onClose: () => void;
}

export function DeviceTrustDialog({
  device,
  open,
  isPending = false,
  onConfirm,
  onClose,
}: DeviceTrustDialogProps) {
  const deviceLabel =
    device.name?.trim() ||
    device.platform?.trim() ||
    device.deviceType;

  return (
    <DeviceOperationConfirmation
      open={open}
      title="Trust this device?"
      description="Confirm that this device is recognised and should receive trusted-device status."
      confirmLabel="Trust device"
      confirmVariant="primary"
      isPending={isPending}
      onConfirm={onConfirm}
      onClose={onClose}
    >
      <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--background-muted)] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[var(--foreground)]">
            {deviceLabel}
          </p>

          <Badge variant="warning" size="sm">
            {device.trustLevel}
          </Badge>
        </div>

        <p className="mt-1 break-all text-xs text-[var(--foreground-muted)]">
          {device.publicId}
        </p>
      </div>

      <p className="text-sm leading-6 text-[var(--foreground-secondary)]">
        Trusting a device changes its security trust level. Only proceed
        when the device has been verified through your operational
        security process.
      </p>
    </DeviceOperationConfirmation>
  );
}