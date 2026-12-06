import Link from 'next/link';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  RoleActionsMenu,
} from '../operations';

import {
  RoleAssignmentBadge,
  RoleCode,
  RoleDisplayOrder,
  RolePublicId,
  RoleStatusBadge,
  RoleSystemBadge,
} from '../shared';

// =============================================================================
// Types
// =============================================================================

export interface RoleTableRowProps {
  readonly role: AdminRole;
  readonly onActivate?: (role: AdminRole) => void;
  readonly onDeactivate?: (role: AdminRole) => void;
}

// =============================================================================
// Role Table Row
// =============================================================================

export function RoleTableRow({
  role,
  onActivate,
  onDeactivate,
}: RoleTableRowProps) {
  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">
      {/* ----------------------------------------------------------------- */}
      {/* Role Identity                                                      */}
      {/* ----------------------------------------------------------------- */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.ROLE(role.publicId)}
            className="text-left text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            {role.name}
          </Link>

          {role.description ? (
            <p className="max-w-md text-xs leading-relaxed text-[var(--foreground-muted)] line-clamp-2">
              {role.description}
            </p>
          ) : null}

          <div className="flex flex-wrap items-center gap-2">
            <RoleCode code={role.code} />
            <RoleSystemBadge isSystem={role.isSystem} />
          </div>

          <RolePublicId publicId={role.publicId} />
        </div>
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Display Order                                                      */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <RoleDisplayOrder
          displayOrder={role.displayOrder}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Lifecycle Status                                                   */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <RoleStatusBadge
          isActive={role.isActive}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Assignment Eligibility                                             */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4">
        <RoleAssignmentBadge
          canBeAssigned={role.canBeAssigned}
        />
      </td>

      {/* ----------------------------------------------------------------- */}
      {/* Actions                                                            */}
      {/* ----------------------------------------------------------------- */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <RoleActionsMenu
          role={role}
          onActivate={onActivate}
          onDeactivate={onDeactivate}
        />
      </td>
    </tr>
  );
}

export default RoleTableRow;