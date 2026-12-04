
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

import {
  DeviceStatusBadge,
} from '../shared';

import {
  formatDateTime,
} from '@/foundation';

export interface DeviceLifecyclePanelProps {
  readonly device: AdminDevice;
}

interface LifecycleDetailProps {
  readonly label: string;
  readonly value?: Date;
}

function LifecycleDetail({
  label,
  value,
}: LifecycleDetailProps) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
        {label}
      </p>

      {value ? (
        <time
          dateTime={value.toISOString()}
          className="text-sm font-medium text-[var(--foreground)]"
        >
          {formatDateTime(value)}
        </time>
      ) : (
        <p className="text-sm text-[var(--foreground-secondary)]">
          Not recorded
        </p>
      )}
    </div>
  );
}

export function DeviceLifecyclePanel({
  device,
}: DeviceLifecyclePanelProps) {
  const isRevoked = Boolean(device.revokedAt);

  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Panel heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Device Lifecycle
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Registration status and device lifecycle timestamps.
          </p>
        </div>

        {/* Current status */}
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Current Status
          </p>

          <div className="mt-3">
            <DeviceStatusBadge status={device.status} />
          </div>
        </div>

        {/* Lifecycle timestamps */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <LifecycleDetail
            label="Registered At"
            value={device.createdAt}
          />

          <LifecycleDetail
            label="Last Updated"
            value={device.updatedAt}
          />

          <LifecycleDetail
            label="Revoked At"
            value={device.revokedAt}
          />
        </div>

        {/* Revocation information */}
        {isRevoked && (
          <div
            role="status"
            className="rounded-[var(--radius-md)] border border-[var(--danger)]/20 bg-[var(--danger-soft)] p-3"
          >
            <p className="text-sm font-medium text-[var(--danger)]">
              This device has been revoked.
            </p>

            <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
              The device lifecycle status indicates that it is no longer active.
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
