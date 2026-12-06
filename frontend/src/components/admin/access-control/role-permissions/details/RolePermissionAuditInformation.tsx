
import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  RolePermissionDate,
  RolePermissionPublicId,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

interface RolePermissionAuditInformationProps {
  readonly rolePermission: AdminRolePermission;
}

// =============================================================================
// Role Permission Audit Information
// =============================================================================

export function RolePermissionAuditInformation({
  rolePermission,
}: RolePermissionAuditInformationProps) {
  return (
    <Card padding="lg">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Audit Information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Record creation and last update information.
          </p>
        </div>

        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Created At
            </p>

            <RolePermissionDate
              value={rolePermission.createdAt}
              showTime
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Last Updated
            </p>

            <RolePermissionDate
              value={rolePermission.updatedAt}
              showTime
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Assignment Reference
            </p>

            <RolePermissionPublicId
              publicId={rolePermission.publicId}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default RolePermissionAuditInformation;
