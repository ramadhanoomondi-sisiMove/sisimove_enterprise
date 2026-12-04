
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

import {
  DevicePublicId,
} from '../shared';

export interface DeviceIdentityPanelProps {
  readonly device: AdminDevice;
}

export function DeviceIdentityPanel({
  device,
}: DeviceIdentityPanelProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Panel heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Device Identity
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Identifiers connecting this device to its registered identity.
          </p>
        </div>

        {/* Device public ID */}
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Device Public ID
          </p>

          <DevicePublicId
            publicId={device.publicId}
          />
        </div>

        {/* Associated identity */}
        <div className="space-y-2">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Identity Public ID
          </p>

          <code
            title={device.identityPublicId}
            className="block max-w-full break-all rounded-[var(--radius-sm)] bg-[var(--background-muted)] px-3 py-2 font-mono text-xs text-[var(--foreground-secondary)]"
          >
            {device.identityPublicId || 'Unavailable'}
          </code>
        </div>
      </div>
    </Card>
  );
}
