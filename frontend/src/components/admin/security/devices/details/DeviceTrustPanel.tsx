
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

import {
  DeviceTrustBadge,
} from '../shared';

export interface DeviceTrustPanelProps {
  readonly device: AdminDevice;
}

export function DeviceTrustPanel({
  device,
}: DeviceTrustPanelProps) {
  const isTrusted = Boolean(device.trustedAt);

  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Panel heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Device Trust
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Review the trust classification and trusted-device history.
          </p>
        </div>

        {/* Trust level */}
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
            Current Trust Level
          </p>

          <div className="mt-3">
            <DeviceTrustBadge
              trustLevel={device.trustLevel}
            />
          </div>
        </div>

        {/* Trust information */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Trust Status
            </p>

            <p className="text-sm font-medium text-[var(--foreground)]">
              {isTrusted ? 'Trusted device' : 'Not trusted'}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Trusted At
            </p>

            <p className="text-sm font-medium text-[var(--foreground)]">
              {device.trustedAt
                ? new Intl.DateTimeFormat('en-KE', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  }).format(device.trustedAt)
                : 'Not recorded'}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
