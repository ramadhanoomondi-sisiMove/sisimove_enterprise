import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  PermissionTableRow,
} from './PermissionTableRow';

export interface PermissionTableProps {
  readonly permissions: readonly AdminPermission[];
  readonly onActivate?: (permission: AdminPermission) => void;
  readonly onDeactivate?: (permission: AdminPermission) => void;
  readonly actionsDisabled?: boolean;
}

export function PermissionTable({
  permissions,
  onActivate,
  onDeactivate,
  actionsDisabled = false,
}: PermissionTableProps) {
  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--border-subtle)]">
      <table className="w-full min-w-[1100px] border-collapse text-left">
        <thead className="bg-[var(--background-subtle)]">
          <tr className="border-b border-[var(--border-subtle)]">
            {[
              'Permission',
              'Code',
              'Resource',
              'Action',
              'Status',
              'Type',
              'Assignment',
              'Updated',
              'Actions',
            ].map((heading) => (
              <th
                key={heading}
                scope="col"
                className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-[var(--border-subtle)]">
          {permissions.map((permission) => (
            <PermissionTableRow
              key={permission.publicId}
              permission={permission}
              onActivate={onActivate}
              onDeactivate={onDeactivate}
              actionsDisabled={actionsDisabled}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}