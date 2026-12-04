import { Badge, Card } from '@/components/ui';

import {
  AdminDeviceTrustLevel,
  type AdminDevice,
} from '@/features/admin/security/devices/models';

import { DeviceTrustBadge } from '../shared/DeviceTrustBadge';

export interface DeviceTrustSummaryProps {
  readonly devices: readonly AdminDevice[];
}

export function DeviceTrustSummary({
  devices,
}: DeviceTrustSummaryProps) {
  const total = devices.length;

  const trusted = devices.filter(
    (device) => device.trustLevel === AdminDeviceTrustLevel.TRUSTED,
  ).length;

  const lowTrust = devices.filter(
    (device) => device.trustLevel === AdminDeviceTrustLevel.LOW,
  ).length;

  const trustedPercentage = total > 0 ? (trusted / total) * 100 : 0;
  const lowTrustPercentage = total > 0 ? (lowTrust / total) * 100 : 0;

  return (
    <Card
      padding="lg"
      className="h-full"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--foreground)]">
            Device trust
          </h3>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Trust classification across registered devices.
          </p>
        </div>

        <Badge variant="outline">
          {total} devices
        </Badge>
      </div>

      <div
        className="mt-6 flex h-3 w-full overflow-hidden rounded-full bg-[var(--background-muted)]"
        role="img"
        aria-label={`${trusted} trusted devices and ${lowTrust} low-trust devices`}
      >
        {total > 0 && (
          <>
            <div
              className="h-full bg-[var(--success)] transition-all"
              style={{ width: `${trustedPercentage}%` }}
            />

            <div
              className="h-full bg-[var(--warning)] transition-all"
              style={{ width: `${lowTrustPercentage}%` }}
            />
          </>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <DeviceTrustBadge trustLevel={AdminDeviceTrustLevel.TRUSTED} />
          </div>

          <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {trusted}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <DeviceTrustBadge trustLevel={AdminDeviceTrustLevel.LOW} />
          </div>

          <span className="text-sm font-semibold tabular-nums text-[var(--foreground)]">
            {lowTrust}
          </span>
        </div>
      </div>
    </Card>
  );
}