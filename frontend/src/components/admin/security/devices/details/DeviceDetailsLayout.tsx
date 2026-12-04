
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import { DeviceIdentityPanel } from './DeviceIdentityPanel';
import { DeviceMetadataPanel } from './DeviceMetadataPanel';
import { DevicePlatformPanel } from './DevicePlatformPanel';
import { DeviceTrustPanel } from './DeviceTrustPanel';
import { DeviceLifecyclePanel } from './DeviceLifecyclePanel';
import { DeviceActivityPanel } from './DeviceActivityPanel';
import { DeviceAuditInformation } from './DeviceAuditInformation';

export interface DeviceDetailsLayoutProps {
  readonly device: AdminDevice;
}

export function DeviceDetailsLayout({
  device,
}: DeviceDetailsLayoutProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <DeviceIdentityPanel device={device} />

        <DeviceMetadataPanel device={device} />

        <DevicePlatformPanel device={device} />

        <DeviceTrustPanel device={device} />

        <DeviceLifecyclePanel device={device} />

        <DeviceActivityPanel device={device} />
      </div>

      <DeviceAuditInformation device={device} />
    </div>
  );
}
