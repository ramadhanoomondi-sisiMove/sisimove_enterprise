
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

import {
  DeviceTypeIcon,
} from '../shared';

export interface DeviceMetadataPanelProps {
  readonly device: AdminDevice;
}

interface MetadataItemProps {
  readonly label: string;
  readonly value?: string;
}

function MetadataItem({
  label,
  value,
}: MetadataItemProps) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
        {label}
      </p>

      <p className="break-words text-sm text-[var(--foreground)]">
        {value?.trim() || 'Not available'}
      </p>
    </div>
  );
}

export function DeviceMetadataPanel({
  device,
}: DeviceMetadataPanelProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Panel heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Device Metadata
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Registered device information and descriptive details.
          </p>
        </div>

        {/* Device type */}
        <div className="flex items-center gap-3 rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--surface)] text-[var(--foreground-secondary)]">
            <DeviceTypeIcon deviceType={device.deviceType} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Device Type
            </p>

            <p className="mt-1 text-sm font-semibold text-[var(--foreground)]">
              {device.deviceType}
            </p>
          </div>
        </div>

        {/* Metadata fields */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MetadataItem
            label="Device Name"
            value={device.name}
          />

          <MetadataItem
            label="Platform"
            value={device.platform}
          />
        </div>
      </div>
    </Card>
  );
}
