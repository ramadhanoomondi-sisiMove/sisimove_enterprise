
'use client';

import { ErrorState } from '@/components/ui';

import { useAdminDevices } from '@/features/admin/security/devices/hooks';

import { DeviceActivitySummary } from './DeviceActivitySummary';
import { DeviceMetricGrid } from './DeviceMetricGrid';
import { DeviceRecentActivity } from './DeviceRecentActivity';
import { DeviceStatusDistribution } from './DeviceStatusDistribution';
import { DeviceTrustSummary } from './DeviceTrustSummary';

export interface DeviceOverviewProps {
  readonly className?: string;
}

export function DeviceOverview({
  className,
}: DeviceOverviewProps) {
  const { devices, query } = useAdminDevices();

  if (query.isLoading) {
    return (
      <div
        className={className}
        aria-label="Loading device overview"
        aria-busy="true"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-36 animate-pulse rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background-muted)]"
            />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
          {Array.from({ length: 2 }, (_, index) => (
            <div
              key={index}
              className="h-64 animate-pulse rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--background-muted)]"
            />
          ))}
        </div>
      </div>
    );
  }

  if (query.error) {
    const message =
      query.error instanceof Error
        ? query.error.message
        : 'An unexpected error occurred while loading device information.';

    return (
      <div className={className}>
        <ErrorState
          title="Unable to load device overview"
          description={message}
          retryAction={{
            label: 'Retry',
            onClick: () => {
              void query.refetch();
            },
          }}
        />
      </div>
    );
  }

  return (
    <section
      className={className}
      aria-labelledby="device-overview-title"
    >
      <div className="mb-6">
        <h2
          id="device-overview-title"
          className="text-lg font-semibold text-[var(--foreground)]"
        >
          Device overview
        </h2>

        <p className="mt-1 text-sm text-[var(--foreground-muted)]">
          A summary of registered devices, lifecycle status, trust
          classification and recorded activity.
        </p>
      </div>

      <DeviceMetricGrid devices={devices} />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DeviceStatusDistribution devices={devices} />

        <DeviceTrustSummary devices={devices} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <DeviceActivitySummary devices={devices} />

        <DeviceRecentActivity devices={devices} />
      </div>

      {query.isFetching && (
        <p
          className="mt-4 text-xs text-[var(--foreground-muted)]"
          role="status"
        >
          Refreshing device information…
        </p>
      )}
    </section>
  );
}
