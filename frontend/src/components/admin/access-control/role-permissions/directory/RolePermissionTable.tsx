
import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import { RolePermissionTableRow } from './RolePermissionTableRow';

// =============================================================================
// Types
// =============================================================================

export interface RolePermissionTableProps {
  readonly rolePermissions: readonly AdminRolePermission[];
  readonly onRevokeRolePermission?: (
    rolePermission: AdminRolePermission,
  ) => void;
}

// =============================================================================
// Role Permission Table
// =============================================================================

export function RolePermissionTable({
  rolePermissions,
  onRevokeRolePermission,
}: RolePermissionTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border)]">
      <table className="w-full min-w-[1050px] border-collapse text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr>
            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
              Assignment
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
              Role
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
              Permission
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
              Created
            </th>

            <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
              Updated
            </th>

            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {rolePermissions.map((rolePermission) => (
            <RolePermissionTableRow
              key={rolePermission.publicId}
              rolePermission={rolePermission}
              onRevoke={onRevokeRolePermission}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RolePermissionTable;
