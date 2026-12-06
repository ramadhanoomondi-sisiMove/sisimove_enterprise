import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  PermissionDate,
} from '../shared';

export interface PermissionAuditInformationProps {
  readonly permission: AdminPermission;
  readonly className?: string;
}

export function PermissionAuditInformation({
  permission,
  className,
}: PermissionAuditInformationProps) {
  return (
    <Card
      className={className}
      padding="md"
    >
      <div className="space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Audit information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
            Record creation and last modification timestamps.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Created at
            </p>

            <PermissionDate
              value={permission.createdAt}
              showTime
            />
          </div>

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Last updated
            </p>

            <PermissionDate
              value={permission.updatedAt}
              showTime
            />
          </div>
        </div>
      </div>
    </Card>
  );
}