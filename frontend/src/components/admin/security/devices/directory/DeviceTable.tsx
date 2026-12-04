
import { Card, EmptyState } from '@/components/ui';

import type {
  AdminDevice,
} from '@/features/admin/security/devices/models';

import { DeviceTableRow } from './DeviceTableRow';

export interface DeviceTableProps {
  readonly devices: readonly AdminDevice[];
  readonly loading?: boolean;

  readonly onTrust: (
    device: AdminDevice,
  ) => Promise<unknown>;

  readonly onRevoke: (
    device: AdminDevice,
  ) => Promise<unknown>;

  readonly actionsDisabled?: boolean;
}

export function DeviceTable({
  devices,
  loading = false,
  onTrust,
  onRevoke,
  actionsDisabled = false,
}: DeviceTableProps) {
  if (loading) {
    return null;
  }

  if (devices.length === 0) {
    return (
      <Card padding="none">
        <EmptyState
          title="No devices found"
          description="Try changing your search or filters to find the device you are looking for."
        />
      </Card>
    );
  }

  return (
    <Card
      padding="none"
      className="overflow-hidden"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1050px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--background-muted)]">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Device
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Type
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Environment
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Status
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Trust
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Last seen
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[var(--border)]">
            {devices.map((device) => (
              <DeviceTableRow
                key={device.publicId}
                device={device}
                onTrust={onTrust}
                onRevoke={onRevoke}
                actionsDisabled={actionsDisabled}
              />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
