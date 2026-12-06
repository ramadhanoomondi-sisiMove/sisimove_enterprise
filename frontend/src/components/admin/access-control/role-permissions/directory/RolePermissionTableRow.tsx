
import Link from 'next/link';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  RolePermissionActionsMenu,
} from '../operations';

import {
  RolePermissionPublicId,
  RolePermissionRoleReference,
  RolePermissionPermissionReference,
  RolePermissionDate,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RolePermissionTableRowProps {
  readonly rolePermission: AdminRolePermission;
  readonly onRevoke?: (
    rolePermission: AdminRolePermission,
  ) => void;
}

// =============================================================================
// Role Permission Table Row
// =============================================================================

export function RolePermissionTableRow({
  rolePermission,
  onRevoke,
}: RolePermissionTableRowProps) {
  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">

      {/* ----------------------------------------------------------------- */}
      {/* Assignment Identity                                               */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.ROLE_PERMISSION(
              rolePermission.publicId,
            )}
            className="text-left text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            View assignment
          </Link>

          <RolePermissionPublicId
            publicId={rolePermission.publicId}
          />
        </div>
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Role Reference                                                     */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <RolePermissionRoleReference
          rolePublicId={rolePermission.rolePublicId}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Permission Reference                                               */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <RolePermissionPermissionReference
          permissionPublicId={rolePermission.permissionPublicId}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Created                                                            */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <RolePermissionDate
          value={rolePermission.createdAt}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Updated                                                            */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <RolePermissionDate
          value={rolePermission.updatedAt}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Actions                                                            */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <RolePermissionActionsMenu
          onRevoke={
            onRevoke
              ? () => onRevoke(rolePermission)
              : undefined
          }
        />
      </td>
    </tr>
  );
}

export default RolePermissionTableRow;
