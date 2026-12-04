import { Card } from '@/components/ui';

import type { AdminDevice } from '@/features/admin/security/devices/models';

export interface DeviceActivitySummaryProps {
  readonly devices: readonly AdminDevice[];
}

function isWithinHours(
  value: Date | undefined,
  hours: number,
  now: number,
): boolean {
  if (!value) {
    return false;
  }

  const timestamp = value.getTime();

  if (!Number.isFinite(timestamp)) {
    return false;
  }

  const age = now - timestamp;

  return age >= 0 && age <= hours * 60 * 60 * 1000;
}

export function DeviceActivitySummary({
  devices,
}: DeviceActivitySummaryProps) {
  const now = Date.now();

  const seenWithin24Hours = devices.filter((device) =>
    isWithinHours(device.lastSeenAt, 24, now),
  ).length;

  const seenWithin7Days = devices.filter((device) =>
    isWithinHours(device.lastSeenAt, 24 * 7, now),
  ).length;

  const withoutRecordedActivity = devices.filter(
    (device) => !device.lastSeenAt,
  ).length;

  return (
    <Card
      padding="lg"
      className="h-full"
    >
      <h3 className="text-base font-semibold text-[var(--foreground)]">
        Activity summary
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Based on the last recorded observation for each device.
      </p>

      <div className="mt-5 divide-y divide-[var(--border)]">
        <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Seen in the last 24 hours
          </span>

          <span className="text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {seenWithin24Hours}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 py-3">
          <span className="text-sm text-[var(--foreground-secondary)]">
            Seen in the last 7 days
          </span>

          <span className="text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {seenWithin7Days}
          </span>
        </div>

        <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
          <span className="text-sm text-[var(--foreground-secondary)]">
            No recorded activity
          </span>

          <span className="text-lg font-semibold tabular-nums text-[var(--foreground)]">
            {withoutRecordedActivity}
          </span>
        </div>
      </div>
    </Card>
  );
}