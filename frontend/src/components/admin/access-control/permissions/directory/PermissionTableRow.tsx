import Link from 'next/link';

import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  PermissionAction,
  PermissionAssignmentBadge,
  PermissionCode,
  PermissionDate,
  PermissionPublicId,
  PermissionResource,
  PermissionStatusBadge,
  PermissionSystemBadge,
} from '../shared';

import {
  PermissionActionsMenu,
} from '../operations';

export interface PermissionTableRowProps {
  readonly permission: AdminPermission;
  readonly onActivate?: (permission: AdminPermission) => void;
  readonly onDeactivate?: (permission: AdminPermission) => void;
  readonly actionsDisabled?: boolean;
}

export function PermissionTableRow({
  permission,
  onActivate,
  onDeactivate,
  actionsDisabled = false,
}: PermissionTableRowProps) {
  const detailsHref = ADMIN_ROUTES.PERMISSION(
    permission.publicId,
  );

  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">
      <td className="px-4 py-3">
        <div className="min-w-0 space-y-1">
          <Link
            href={detailsHref}
            className="block text-sm font-medium text-[var(--brand)] hover:underline"
          >
            {permission.name}
          </Link>

          {permission.description ? (
            <p className="max-w-xs truncate text-xs text-[var(--foreground-muted)]">
              {permission.description}
            </p>
          ) : null}

          <Link
            href={detailsHref}
            className="block w-fit hover:underline"
          >
            <PermissionPublicId
              publicId={permission.publicId}
            />
          </Link>
        </div>
      </td>

      <td className="px-4 py-3">
        <PermissionCode code={permission.code} />
      </td>

      <td className="px-4 py-3">
        <PermissionResource resource={permission.resource} />
      </td>

      <td className="px-4 py-3">
        <PermissionAction action={permission.action} />
      </td>

      <td className="px-4 py-3">
        <PermissionStatusBadge isActive={permission.isActive} />
      </td>

      <td className="px-4 py-3">
        <PermissionSystemBadge isSystem={permission.isSystem} />
      </td>

      <td className="px-4 py-3">
        <PermissionAssignmentBadge
          canBeAssigned={permission.canBeAssigned}
        />
      </td>

      <td className="px-4 py-3 whitespace-nowrap">
        <PermissionDate value={permission.updatedAt} />
      </td>

      <td className="px-4 py-3 text-right">
        <PermissionActionsMenu
          isActive={permission.isActive}
          disabled={actionsDisabled}
          onActivate={
            onActivate
              ? () => onActivate(permission)
              : undefined
          }
          onDeactivate={
            onDeactivate
              ? () => onDeactivate(permission)
              : undefined
          }
        />
      </td>
    </tr>
  );
}

export default PermissionTableRow;