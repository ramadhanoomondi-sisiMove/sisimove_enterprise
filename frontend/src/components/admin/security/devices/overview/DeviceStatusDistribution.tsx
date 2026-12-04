import { Card } from '@/components/ui';

import {
  AdminDeviceStatus,
  type AdminDevice,
} from '@/features/admin/security/devices/models';

import { DeviceStatusBadge } from '../shared/DeviceStatusBadge';

export interface DeviceStatusDistributionProps {
  readonly devices: readonly AdminDevice[];
}

export function DeviceStatusDistribution({
  devices,
}: DeviceStatusDistributionProps) {
  const total = devices.length;

  const active = devices.filter(
    (device) => device.status === AdminDeviceStatus.ACTIVE,
  ).length;

  const revoked = devices.filter(
    (device) => device.status === AdminDeviceStatus.REVOKED,
  ).length;

  const activePercentage = total > 0 ? (active / total) * 100 : 0;
  const revokedPercentage = total > 0 ? (revoked / total) * 100 : 0;

  return (
    <Card
      padding="lg"
      className="h-full"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Device status
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Distribution by lifecycle status.
          </p>
        </div>

        <span className="text-sm font-medium tabular-nums text-[var(--foreground-secondary)]">
          {total} total
        </span>
      </div>

      <div
        className="mt-6 flex h-3 w-full overflow-hidden rounded-full bg-[var(--background-muted)]"
        role="img"
        aria-label={`${active} active devices and ${revoked} revoked devices`}
      >
        {total > 0 && (
          <>
            <div
              className="h-full bg-[var(--success)] transition-all"
              style={{ width: `${activePercentage}%` }}
            />

            <div
              className="h-full bg-[var(--danger)] transition-all"
              style={{ width: `${revokedPercentage}%` }}
            />
          </>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <DeviceStatusBadge status={AdminDeviceStatus.ACTIVE} />
            <span className="text-sm text-[var(--foreground-secondary)]">
              Active
            </span>
          </div>

          <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {active}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <DeviceStatusBadge status={AdminDeviceStatus.REVOKED} />
            <span className="text-sm text-[var(--foreground-secondary)]">
              Revoked
            </span>
          </div>

          <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {revoked}
          </span>
        </div>
      </div>
    </Card>
  );
}