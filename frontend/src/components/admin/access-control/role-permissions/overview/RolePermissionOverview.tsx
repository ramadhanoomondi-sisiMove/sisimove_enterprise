
'use client';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  useAdminRolePermissions,
} from '@/features/admin/access-control/role-permissions/hooks';

import {
  ErrorState,
  Spinner,
} from '@/components/ui';

import {
  RolePermissionSectionHeader,
} from '../layout';

import {
  RolePermissionMetricGrid,
} from './RolePermissionMetricGrid';

import {
  RolePermissionMetricCard,
} from './RolePermissionMetricCard';

import {
  RolePermissionRoleSummary,
} from './RolePermissionRoleSummary';

import {
  RolePermissionPermissionSummary,
} from './RolePermissionPermissionSummary';

import {
  RolePermissionAssignmentSummary,
} from './RolePermissionAssignmentSummary';

// =============================================================================
// Types
// =============================================================================

export interface RolePermissionOverviewProps {
  readonly className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatCount(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

// =============================================================================
// Metric Calculations
// =============================================================================

function getRolePermissionMetrics(
  rolePermissions: readonly AdminRolePermission[],
) {
  const totalAssignments = rolePermissions.length;

  const uniqueRoles = new Set(
    rolePermissions.map(
      (assignment) => assignment.rolePublicId,
    ),
  ).size;

  const uniquePermissions = new Set(
    rolePermissions.map(
      (assignment) => assignment.permissionPublicId,
    ),
  ).size;

  const averageAssignmentsPerRole = uniqueRoles > 0
    ? totalAssignments / uniqueRoles
    : 0;

  return [
    {
      id: 'total-assignments',
      label: 'Total assignments',
      value: formatCount(totalAssignments),
      description: 'All role-permission records returned by the API.',
    },
    {
      id: 'roles-represented',
      label: 'Roles represented',
      value: formatCount(uniqueRoles),
      description: 'Unique roles with permission assignments.',
    },
    {
      id: 'permissions-represented',
      label: 'Permissions represented',
      value: formatCount(uniquePermissions),
      description: 'Unique permissions assigned to roles.',
    },
    {
      id: 'average-assignments',
      label: 'Average assignments per role',
      value: averageAssignmentsPerRole.toFixed(1),
      description: 'Average number of assignments per represented role.',
    },
  ];
}

// =============================================================================
// Summary Calculations
// =============================================================================

function getRolePermissionSummary(
  rolePermissions: readonly AdminRolePermission[],
) {
  const rolePublicIds = new Set<string>();
  const permissionPublicIds = new Set<string>();

  for (const assignment of rolePermissions) {
    rolePublicIds.add(assignment.rolePublicId);
    permissionPublicIds.add(assignment.permissionPublicId);
  }

  return {
    totalAssignments: rolePermissions.length,
    rolePublicIds: Array.from(rolePublicIds).sort(),
    permissionPublicIds: Array.from(permissionPublicIds).sort(),
  };
}

// =============================================================================
// Role Permission Overview
// =============================================================================

export function RolePermissionOverview({
  className,
}: RolePermissionOverviewProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    rolePermissions,
    query,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminRolePermissions();

  // ---------------------------------------------------------------------------
  // Initial Loading
  // ---------------------------------------------------------------------------

  if (isLoading && query.data === undefined) {
    return (
      <div
        className="flex min-h-48 items-center justify-center"
        role="status"
      >
        <Spinner
          size="lg"
          label="Loading role permission overview"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error
  // ---------------------------------------------------------------------------

  if (isError && query.data === undefined) {
    return (
      <ErrorState
        title="Unable to load role permission overview"
        description="We could not retrieve role-permission records. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: () => {
            void refetch();
          },
        }}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Derived Overview Data
  // ---------------------------------------------------------------------------

  const metrics = getRolePermissionMetrics(rolePermissions);

  const summary = getRolePermissionSummary(rolePermissions);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Role permission overview"
      aria-busy={isFetching}
      className={cn(
        'flex min-w-0 flex-col gap-6',
        className,
      )}
    >
      <RolePermissionSectionHeader
        title="Role permission overview"
        description="A summary of role-to-permission assignments and the roles and permissions represented in the access-control system."
        actions={
          isFetching ? (
            <span className="text-xs text-[var(--foreground-muted)]">
              Updating...
            </span>
          ) : undefined
        }
      />

      <RolePermissionMetricGrid>
        {metrics.map((metric) => (
          <RolePermissionMetricCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            description={metric.description}
          />
        ))}
      </RolePermissionMetricGrid>

      <RolePermissionAssignmentSummary
        totalAssignments={summary.totalAssignments}
        uniqueRoles={summary.rolePublicIds.length}
        uniquePermissions={summary.permissionPublicIds.length}
      />

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <RolePermissionRoleSummary
          rolePublicIds={summary.rolePublicIds}
        />

        <RolePermissionPermissionSummary
          permissionPublicIds={summary.permissionPublicIds}
        />
      </div>
    </section>
  );
}

export default RolePermissionOverview;
