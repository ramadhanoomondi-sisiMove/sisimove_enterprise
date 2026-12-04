import {
  AdminDeviceStatus,
  AdminDeviceTrustLevel,
  type AdminDevice,
} from '@/features/admin/security/devices/models';

import { DeviceMetricCard } from './DeviceMetricCard';

export interface DeviceMetricGridProps {
  readonly devices: readonly AdminDevice[];
}

export function DeviceMetricGrid({
  devices,
}: DeviceMetricGridProps) {
  const totalDevices = devices.length;

  const activeDevices = devices.filter(
    (device) => device.status === AdminDeviceStatus.ACTIVE,
  ).length;

  const revokedDevices = devices.filter(
    (device) => device.status === AdminDeviceStatus.REVOKED,
  ).length;

  const trustedDevices = devices.filter(
    (device) => device.trustLevel === AdminDeviceTrustLevel.TRUSTED,
  ).length;

  return (
    <section
      aria-label="Device metrics"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <DeviceMetricCard
        label="Total devices"
        value={totalDevices}
        description="All devices associated with this identity."
        tone="default"
      />

      <DeviceMetricCard
        label="Active devices"
        value={activeDevices}
        description="Devices currently in an active lifecycle state."
        tone="success"
      />

      <DeviceMetricCard
        label="Revoked devices"
        value={revokedDevices}
        description="Devices whose access has been revoked."
        tone="danger"
      />

      <DeviceMetricCard
        label="Trusted devices"
        value={trustedDevices}
        description="Devices explicitly marked as trusted."
        tone="brand"
      />
    </section>
  );
}