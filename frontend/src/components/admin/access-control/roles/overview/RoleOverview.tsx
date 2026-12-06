
'use client';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  useAdminRoles,
} from '@/features/admin/access-control/roles/hooks';

import {
  ErrorState,
  Spinner,
} from '@/components/ui';

import {
  RoleSectionHeader,
} from '../layout';

import {
  RoleMetricGrid,
  type RoleMetric,
} from './RoleMetricGrid';

import {
  RoleStatusDistribution,
  type RoleStatusDistributionItem,
} from './RoleStatusDistribution';

import {
  RoleSystemSummary,
} from './RoleSystemSummary';

// =============================================================================
// Types
// =============================================================================

export interface RoleOverviewProps {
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

function getRoleMetrics(
  roles: readonly AdminRole[],
): RoleMetric[] {
  const activeCount = roles.filter(
    (role) => role.isActive,
  ).length;

  const systemCount = roles.filter(
    (role) => role.isSystem,
  ).length;

  const assignableCount = roles.filter(
    (role) => role.canBeAssigned,
  ).length;

  return [
    {
      id: 'total-roles',
      label: 'Total roles',
      value: formatCount(roles.length),
      description: 'All role records returned by the API.',
    },
    {
      id: 'active-roles',
      label: 'Active roles',
      value: formatCount(activeCount),
      description: 'Roles currently marked as active.',
    },
    {
      id: 'system-roles',
      label: 'System roles',
      value: formatCount(systemCount),
      description: 'Roles identified as system-owned.',
    },
    {
      id: 'assignable-roles',
      label: 'Assignable roles',
      value: formatCount(assignableCount),
      description: 'Roles the backend marks as assignable.',
    },
  ];
}

// =============================================================================
// Status Distribution
// =============================================================================

function getStatusDistribution(
  roles: readonly AdminRole[],
): RoleStatusDistributionItem[] {
  const total = roles.length;

  const activeCount = roles.filter(
    (role) => role.isActive,
  ).length;

  const inactiveCount = total - activeCount;

  return [
    {
      status: 'ACTIVE',
      count: activeCount,
      percentage: total > 0
        ? (activeCount / total) * 100
        : 0,
    },
    {
      status: 'INACTIVE',
      count: inactiveCount,
      percentage: total > 0
        ? (inactiveCount / total) * 100
        : 0,
    },
  ];
}

// =============================================================================
// System Summary
// =============================================================================

function getSystemSummary(
  roles: readonly AdminRole[],
) {
  let systemCount = 0;
  let customCount = 0;
  let assignableCount = 0;
  let notAssignableCount = 0;

  for (const role of roles) {
    if (role.isSystem) {
      systemCount += 1;
    } else {
      customCount += 1;
    }

    if (role.canBeAssigned) {
      assignableCount += 1;
    } else {
      notAssignableCount += 1;
    }
  }

  return {
    systemCount,
    customCount,
    assignableCount,
    notAssignableCount,
  };
}

// =============================================================================
// Role Overview
// =============================================================================

export function RoleOverview({
  className,
}: RoleOverviewProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    roles,
    query,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminRoles();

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
          label="Loading role overview"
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
        title="Unable to load role overview"
        description="We could not retrieve role records. Please try again."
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

  const metrics = getRoleMetrics(roles);

  const statusDistribution =
    getStatusDistribution(roles);

  const systemSummary =
    getSystemSummary(roles);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Role overview"
      aria-busy={isFetching}
      className={cn(
        'flex min-w-0 flex-col gap-6',
        className,
      )}
    >
      <RoleSectionHeader
        title="Role overview"
        description="A summary of role records, lifecycle status, system ownership and assignment eligibility."
        actions={
          isFetching ? (
            <span className="text-xs text-[var(--foreground-muted)]">
              Updating...
            </span>
          ) : undefined
        }
      />

      <RoleMetricGrid
        metrics={metrics}
        columns={4}
      />

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <RoleStatusDistribution
          items={statusDistribution}
          total={roles.length}
        />

        <RoleSystemSummary
          systemCount={systemSummary.systemCount}
          customCount={systemSummary.customCount}
          assignableCount={systemSummary.assignableCount}
          notAssignableCount={systemSummary.notAssignableCount}
        />
      </div>
    </section>
  );
}

export default RoleOverview;
