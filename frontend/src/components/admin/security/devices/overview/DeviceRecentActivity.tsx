import Link from 'next/link';

import { Badge, Card, EmptyState } from '@/components/ui';

import type { AdminDevice } from '@/features/admin/security/devices/models';

import {
  DeviceStatusBadge,
  DeviceTrustBadge,
  DeviceTypeIcon,
} from '../shared';

export interface DeviceRecentActivityProps {
  readonly devices: readonly AdminDevice[];
  readonly limit?: number;
}

function getDeviceLabel(device: AdminDevice): string {
  return (
    device.name?.trim() ||
    device.browser?.trim() ||
    `${device.deviceType.toLowerCase()} device`
  );
}

function getActivityDate(device: AdminDevice): Date {
  return device.lastSeenAt ?? device.createdAt;
}

function formatActivityDate(value: Date): string {
  if (!Number.isFinite(value.getTime())) {
    return 'Date unavailable';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(value);
}

export function DeviceRecentActivity({
  devices,
  limit = 5,
}: DeviceRecentActivityProps) {
  const recentDevices = [...devices]
    .sort(
      (left, right) =>
        getActivityDate(right).getTime() -
        getActivityDate(left).getTime(),
    )
    .slice(0, Math.max(0, limit));

  return (
    <Card
      padding="lg"
      className="h-full"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Recent device activity
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Latest recorded device observations and registrations.
          </p>
        </div>

        <Badge variant="outline">
          Latest {recentDevices.length}
        </Badge>
      </div>

      {recentDevices.length === 0 ? (
        <EmptyState
          title="No device activity"
          description="Device activity will appear here when devices are registered or observed."
        />
      ) : (
        <div className="mt-5 divide-y divide-[var(--border)]">
          {recentDevices.map((device) => (
            <div
              key={device.publicId}
              className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]">
                  <DeviceTypeIcon deviceType={device.deviceType} />
                </div>

                <div className="min-w-0">
                  <Link
                    href={`/admin/security/devices/${encodeURIComponent(device.publicId)}`}
                    className="block truncate text-sm font-semibold text-[var(--foreground)] hover:text-[var(--brand)]"
                  >
                    {getDeviceLabel(device)}
                  </Link>

                  <p className="mt-1 truncate font-mono text-xs text-[var(--foreground-muted)]">
                    {device.publicId}
                  </p>

                  <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                    {device.lastSeenAt
                      ? `Last seen ${formatActivityDate(device.lastSeenAt)}`
                      : `Registered ${formatActivityDate(device.createdAt)}`}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
                <DeviceStatusBadge status={device.status} />
                <DeviceTrustBadge trustLevel={device.trustLevel} />
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}