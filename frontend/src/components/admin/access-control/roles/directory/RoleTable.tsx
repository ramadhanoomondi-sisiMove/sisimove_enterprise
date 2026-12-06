import { Card } from '@/components/ui';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import { RoleTableRow } from './RoleTableRow';

// =============================================================================
// Types
// =============================================================================

export interface RoleTableProps {
  readonly roles: readonly AdminRole[];
  readonly onActivate?: (role: AdminRole) => void;
  readonly onDeactivate?: (role: AdminRole) => void;
}

// =============================================================================
// Role Table
// =============================================================================

export function RoleTable({
  roles,
  onActivate,
  onDeactivate,
}: RoleTableProps) {
  return (
    <Card padding="none" className="min-w-0 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--background-subtle)]">
              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Role
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Display order
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Status
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Assignment
              </th>

              <th
                scope="col"
                className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {roles.map((role) => (
              <RoleTableRow
                key={role.publicId}
                role={role}
                onActivate={onActivate}
                onDeactivate={onDeactivate}
              />
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default RoleTable;