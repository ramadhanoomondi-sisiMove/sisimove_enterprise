
import { Card } from '@/components/ui';

export interface RolePermissionAssignmentSummaryProps {
  totalAssignments: number;
  uniqueRoles: number;
  uniquePermissions: number;
}

export function RolePermissionAssignmentSummary({
  totalAssignments,
  uniqueRoles,
  uniquePermissions,
}: RolePermissionAssignmentSummaryProps) {
  return (
    <Card padding="md" className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Assignment summary
        </h3>

        <p className="mt-1 text-sm text-[var(--foreground-secondary)]">
          Overview of the role-to-permission relationships currently returned
          by the system.
        </p>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Assignments
          </dt>
          <dd className="mt-1 text-xl font-semibold text-[var(--foreground)]">
            {totalAssignments}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Unique roles
          </dt>
          <dd className="mt-1 text-xl font-semibold text-[var(--foreground)]">
            {uniqueRoles}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Unique permissions
          </dt>
          <dd className="mt-1 text-xl font-semibold text-[var(--foreground)]">
            {uniquePermissions}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
