
import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  Card,
} from '@/components/ui';

import {
  RolePermissionPublicId,
  RolePermissionDate,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

interface RolePermissionInformationPanelProps {
  readonly rolePermission: AdminRolePermission;
}

// =============================================================================
// Role Permission Information Panel
// =============================================================================

export function RolePermissionInformationPanel({
  rolePermission,
}: RolePermissionInformationPanelProps) {
  return (
    <Card padding="lg">
      <div className="space-y-5">
        <div>
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Assignment Information
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Basic information identifying this assignment.
          </p>
        </div>

        <div className="grid min-w-0 gap-5 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Assignment ID
            </p>

            <RolePermissionPublicId
              publicId={rolePermission.publicId}
            />
          </div>

          <div className="min-w-0 space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Created
            </p>

            <RolePermissionDate
              value={rolePermission.createdAt}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}

export default RolePermissionInformationPanel;
