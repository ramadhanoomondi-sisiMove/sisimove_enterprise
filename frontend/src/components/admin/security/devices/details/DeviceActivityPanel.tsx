
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

import {
  formatDateTime,
} from '@/foundation';

export interface DeviceActivityPanelProps {
  readonly device: AdminDevice;
}

export function DeviceActivityPanel({
  device,
}: DeviceActivityPanelProps) {
  const lastSeenAt = device.lastSeenAt;

  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Panel heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Device Activity
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Review the latest recorded activity for this device.
          </p>
        </div>

        {/* Last seen summary */}
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Last Seen
          </p>

          <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">
            {lastSeenAt
              ? formatDateTime(lastSeenAt)
              : 'Never recorded'}
          </p>

          {lastSeenAt && (
            <time
              dateTime={lastSeenAt.toISOString()}
              className="mt-1 block text-xs text-[var(--foreground-muted)]"
            >
              {lastSeenAt.toISOString()}
            </time>
          )}
        </div>

        {/* Activity information */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Activity Record
            </p>

            <p className="text-sm font-medium text-[var(--foreground)]">
              {lastSeenAt ? 'Recorded' : 'No activity recorded'}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Device Status
            </p>

            <p className="text-sm font-medium text-[var(--foreground)]">
              {device.status}
            </p>
          </div>
        </div>

        {/* Activity limitation */}
        <p className="text-xs leading-5 text-[var(--foreground-muted)]">
          This information reflects the last activity timestamp available
          from the device record. It does not represent a live connection
          status.
        </p>
      </div>
    </Card>
  );
}
