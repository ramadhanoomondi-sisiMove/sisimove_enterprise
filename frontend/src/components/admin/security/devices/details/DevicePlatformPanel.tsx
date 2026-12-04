
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

export interface DevicePlatformPanelProps {
  readonly device: AdminDevice;
}

interface PlatformDetailProps {
  readonly label: string;
  readonly value?: string;
}

function PlatformDetail({
  label,
  value,
}: PlatformDetailProps) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
        {label}
      </p>

      <p className="break-words text-sm font-medium text-[var(--foreground)]">
        {value?.trim() || 'Not available'}
      </p>
    </div>
  );
}

export function DevicePlatformPanel({
  device,
}: DevicePlatformPanelProps) {
  const operatingSystem = [
    device.operatingSystem,
    device.operatingSystemVersion,
  ]
    .filter(Boolean)
    .join(' ');

  const browser = [
    device.browser,
    device.browserVersion,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Panel heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Platform & Environment
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Technical environment information reported by this device.
          </p>
        </div>

        {/* Platform summary */}
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Platform
          </p>

          <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">
            {device.platform?.trim() || 'Not available'}
          </p>
        </div>

        {/* Environment details */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <PlatformDetail
            label="Operating System"
            value={operatingSystem}
          />

          <PlatformDetail
            label="OS Version"
            value={device.operatingSystemVersion}
          />

          <PlatformDetail
            label="Browser"
            value={browser}
          />

          <PlatformDetail
            label="Browser Version"
            value={device.browserVersion}
          />
        </div>
      </div>
    </Card>
  );
}
