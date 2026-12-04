
import type {
  AdminDevice,
} from '@/features/admin/security/devices/models/admin-device.model';

import {
  Card,
} from '@/components/ui';

import {
  formatDateTime,
} from '@/foundation';

export interface DeviceAuditInformationProps {
  readonly device: AdminDevice;
}

interface AuditFieldProps {
  readonly label: string;
  readonly value: Date;
}

function AuditField({
  label,
  value,
}: AuditFieldProps) {
  return (
    <div className="min-w-0 space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
        {label}
      </p>

      <time
        dateTime={value.toISOString()}
        className="text-sm font-medium text-[var(--foreground)]"
      >
        {formatDateTime(value)}
      </time>
    </div>
  );
}

export function DeviceAuditInformation({
  device,
}: DeviceAuditInformationProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
    >
      <div className="space-y-5">
        {/* Heading */}
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Audit Information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Record of when this device was created and last updated.
          </p>
        </div>

        {/* Audit timestamps */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <AuditField
            label="Created At"
            value={device.createdAt}
          />

          <AuditField
            label="Last Updated At"
            value={device.updatedAt}
          />
        </div>

        {/* Record reference */}
        <div className="border-t border-[var(--border-subtle)] pt-4">
          <p className="text-xs text-[var(--foreground-muted)]">
            Device record reference
          </p>

          <code className="mt-1 block break-all font-mono text-xs text-[var(--foreground-secondary)]">
            {device.publicId}
          </code>
        </div>
      </div>
    </Card>
  );
}
