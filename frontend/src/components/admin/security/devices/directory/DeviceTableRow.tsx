
import Link from 'next/link';

import { formatDateTime } from '@/foundation';
import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  DevicePublicId,
  DeviceStatusBadge,
  DeviceTrustBadge,
  DeviceTypeIcon,
  DevicePlatform,
  DeviceLastSeen,
} from '../shared';

import {
  DeviceActionsMenu,
} from '../operations';

export interface DeviceTableRowProps {
  readonly device: AdminDevice;

  readonly onTrust: (
    device: AdminDevice,
  ) => Promise<unknown>;

  readonly onRevoke: (
    device: AdminDevice,
  ) => Promise<unknown>;

  readonly actionsDisabled?: boolean;
}

function getDeviceName(device: AdminDevice): string {
  return (
    device.name?.trim() ||
    device.browser?.trim() ||
    `${device.deviceType.toLowerCase()} device`
  );
}

export function DeviceTableRow({
  device,
  onTrust,
  onRevoke,
  actionsDisabled = false,
}: DeviceTableRowProps) {
  const deviceHref = ADMIN_ROUTES.DEVICE(device.publicId);
  const deviceName = getDeviceName(device);

  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">
      {/* Device */}
      <td className="px-4 py-3">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]">
            <DeviceTypeIcon deviceType={device.deviceType} />
          </div>

          <div className="min-w-0 space-y-1">
            <Link
              href={deviceHref}
              className="inline-flex max-w-64 rounded-sm focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2"
            >
              <span className="truncate text-sm font-semibold text-[var(--foreground)] hover:text-[var(--brand)]">
                {deviceName}
              </span>
            </Link>

                <div>
            <DevicePublicId
              publicId={device.publicId}
              className="max-w-48"
            />
          </div>

            <DeviceStatusBadge status={device.status} />
          </div>
        </div>
      </td>

      {/* Device type and platform */}
      <td className="px-4 py-3">
        <div className="text-sm text-[var(--foreground)]">
          {device.deviceType}
        </div>

        <div className="mt-1">
          <DevicePlatform platform={device.platform} />
        </div>
      </td>

      {/* Operating environment */}
      <td className="px-4 py-3">
        <div className="text-sm text-[var(--foreground)]">
          {[
            device.operatingSystem,
            device.operatingSystemVersion,
          ]
            .filter(Boolean)
            .join(' ') || 'Environment unavailable'}
        </div>

        {device.browser && (
          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            {device.browser}
            {device.browserVersion
              ? ` ${device.browserVersion}`
              : ''}
          </p>
        )}
      </td>

      {/* Trust */}
      <td className="px-4 py-3">
        <DeviceTrustBadge
          trustLevel={device.trustLevel}
        />
      </td>

      {/* Last activity */}
      <td className="whitespace-nowrap px-4 py-3 text-sm text-[var(--foreground-secondary)]">
        {device.lastSeenAt ? (
          <time dateTime={device.lastSeenAt.toISOString()}>
            {formatDateTime(device.lastSeenAt)}
          </time>
        ) : (
          <DeviceLastSeen lastSeenAt={device.lastSeenAt} />
        )}
      </td>

      {/* Actions */}
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-2">
          <Link
            href={deviceHref}
            className="text-sm font-medium text-[var(--brand)] hover:underline"
          >
            View
          </Link>

          <DeviceActionsMenu
            device={device}
            onTrust={() => onTrust(device)}
            onRevoke={() => onRevoke(device)}
            disabled={actionsDisabled}
          />
        </div>
      </td>
    </tr>
  );
}
