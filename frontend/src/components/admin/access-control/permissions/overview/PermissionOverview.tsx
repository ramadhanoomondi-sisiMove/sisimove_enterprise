'use client';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminPermission,
} from '@/features/admin/access-control/permissions/models';

import {
  useAdminPermissions,
} from '@/features/admin/access-control/permissions/hooks';

import {
  ErrorState,
  Spinner,
} from '@/components/ui';

import {
  PermissionSectionHeader,
} from '../layout';

import {
  PermissionMetricGrid,
  type PermissionMetric,
} from './PermissionMetricGrid';

import {
  PermissionStatusDistribution,
  type PermissionStatusDistributionItem,
} from './PermissionStatusDistribution';

import {
  PermissionResourceDistribution,
  type PermissionResourceDistributionItem,
} from './PermissionResourceDistribution';

import {
  PermissionSystemSummary,
} from './PermissionSystemSummary';

// =============================================================================
// Types
// =============================================================================

export interface PermissionOverviewProps {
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

function getPermissionMetrics(
  permissions: readonly AdminPermission[],
): PermissionMetric[] {
  const activeCount = permissions.filter(
    (permission) => permission.isActive,
  ).length;

  const systemCount = permissions.filter(
    (permission) => permission.isSystem,
  ).length;

  const assignableCount = permissions.filter(
    (permission) => permission.canBeAssigned,
  ).length;

  return [
    {
      id: 'total-permissions',
      label: 'Total permissions',
      value: formatCount(permissions.length),
      description: 'All permission records returned by the API.',
    },
    {
      id: 'active-permissions',
      label: 'Active permissions',
      value: formatCount(activeCount),
      description: 'Permissions currently marked as active.',
    },
    {
      id: 'system-permissions',
      label: 'System permissions',
      value: formatCount(systemCount),
      description: 'Permissions identified as system-owned.',
    },
    {
      id: 'assignable-permissions',
      label: 'Assignable permissions',
      value: formatCount(assignableCount),
      description: 'Permissions the backend marks as assignable.',
    },
  ];
}

// =============================================================================
// Status Distribution
// =============================================================================

function getStatusDistribution(
  permissions: readonly AdminPermission[],
): PermissionStatusDistributionItem[] {
  const total = permissions.length;

  const activeCount = permissions.filter(
    (permission) => permission.isActive,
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
// Resource Distribution
// =============================================================================

function getResourceDistribution(
  permissions: readonly AdminPermission[],
): PermissionResourceDistributionItem[] {
  const resourceCounts = new Map<string, number>();

  for (const permission of permissions) {
    const resource = permission.resource.trim() || 'UNSPECIFIED';

    resourceCounts.set(
      resource,
      (resourceCounts.get(resource) ?? 0) + 1,
    );
  }

  const total = permissions.length;

  return Array.from(
    resourceCounts,
    ([resource, count]) => ({
      resource,
      count,
      percentage: total > 0
        ? (count / total) * 100
        : 0,
    }),
  ).sort((first, second) =>
    second.count - first.count
    || first.resource.localeCompare(second.resource),
  );
}

// =============================================================================
// System Summary
// =============================================================================

function getSystemSummary(
  permissions: readonly AdminPermission[],
) {
  let systemCount = 0;
  let customCount = 0;
  let assignableCount = 0;
  let notAssignableCount = 0;

  for (const permission of permissions) {
    if (permission.isSystem) {
      systemCount += 1;
    } else {
      customCount += 1;
    }

    if (permission.canBeAssigned) {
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
// Permission Overview
// =============================================================================

export function PermissionOverview({
  className,
}: PermissionOverviewProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    permissions,
    query,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminPermissions();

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
          label="Loading permission overview"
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
        title="Unable to load permission overview"
        description="We could not retrieve permission records. Please try again."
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

  const metrics = getPermissionMetrics(permissions);

  const statusDistribution =
    getStatusDistribution(permissions);

  const resourceDistribution =
    getResourceDistribution(permissions);

  const systemSummary =
    getSystemSummary(permissions);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Permission overview"
      aria-busy={isFetching}
      className={cn(
        'flex min-w-0 flex-col gap-6',
        className,
      )}
    >
      <PermissionSectionHeader
        title="Permission overview"
        description="A summary of permission records, status, resource coverage and assignment eligibility."
        actions={
          isFetching ? (
            <span className="text-xs text-[var(--foreground-muted)]">
              Updating...
            </span>
          ) : undefined
        }
      />

      <PermissionMetricGrid
        metrics={metrics}
        columns={4}
      />

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <PermissionStatusDistribution
          items={statusDistribution}
          total={permissions.length}
        />

        <PermissionResourceDistribution
          items={resourceDistribution}
          total={permissions.length}
        />
      </div>

      <PermissionSystemSummary
        systemCount={systemSummary.systemCount}
        customCount={systemSummary.customCount}
        assignableCount={systemSummary.assignableCount}
        notAssignableCount={systemSummary.notAssignableCount}
      />
    </section>
  );
}

export default PermissionOverview;