
'use client';

import { useMemo } from 'react';

import { Button, Card } from '@/components/ui';

import {
  AdminNotificationChannel,
  AdminNotificationDeliveryStatus,
  AdminNotificationStatus,
} from '@/features/admin/communications/notifications/models';

import type {
  AdminNotification,
  AdminNotificationStatusCounts,
  AdminNotificationDeliveryStatusCounts,
} from '@/features/admin/communications/notifications/models';

import { useAdminNotifications } from '@/features/admin/communications/notifications';

import { formatNumber } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

import { NotificationMetricGrid } from './NotificationMetricGrid';
import { NotificationSummary } from './NotificationSummary';
import { NotificationDeliverySummary } from './NotificationDeliverySummary';
import { NotificationChannelSummary } from './NotificationChannelSummary';
import { NotificationControlAlerts } from './NotificationControlAlerts';

// =============================================================================
// Types
// =============================================================================

interface NotificationOverviewData {
  readonly totalNotifications: number;
  readonly notificationsWithDeliveries: number;
  readonly notificationsWithoutDeliveries: number;
  readonly totalDeliveries: number;
  readonly statusCounts: AdminNotificationStatusCounts;
  readonly deliveryStatusCounts: AdminNotificationDeliveryStatusCounts;
  readonly channelCounts: Record<AdminNotificationChannel, number>;
}

// =============================================================================
// Helpers
// =============================================================================

function calculateOverview(
  notifications: readonly AdminNotification[],
): NotificationOverviewData {
  const statusCounts: AdminNotificationStatusCounts = {
    [AdminNotificationStatus.PENDING]: 0,
    [AdminNotificationStatus.SENT]: 0,
    [AdminNotificationStatus.READ]: 0,
    [AdminNotificationStatus.FAILED]: 0,
    [AdminNotificationStatus.CANCELLED]: 0,
  };

  const deliveryStatusCounts: AdminNotificationDeliveryStatusCounts = {
    [AdminNotificationDeliveryStatus.PENDING]: 0,
    [AdminNotificationDeliveryStatus.SENT]: 0,
    [AdminNotificationDeliveryStatus.DELIVERED]: 0,
    [AdminNotificationDeliveryStatus.FAILED]: 0,
    [AdminNotificationDeliveryStatus.CANCELLED]: 0,
  };

  const channelCounts: Record<AdminNotificationChannel, number> = {
    [AdminNotificationChannel.IN_APP]: 0,
    [AdminNotificationChannel.PUSH]: 0,
    [AdminNotificationChannel.EMAIL]: 0,
    [AdminNotificationChannel.SMS]: 0,
  };

  let notificationsWithDeliveries = 0;
  let totalDeliveries = 0;

  notifications.forEach((notification) => {
    statusCounts[notification.status] += 1;

    if (notification.deliveries.length > 0) {
      notificationsWithDeliveries += 1;
    }

    notification.deliveries.forEach((delivery) => {
      deliveryStatusCounts[delivery.status] += 1;
      channelCounts[delivery.channel] += 1;
      totalDeliveries += 1;
    });
  });

  return {
    totalNotifications: notifications.length,
    notificationsWithDeliveries,
    notificationsWithoutDeliveries:
      notifications.length - notificationsWithDeliveries,
    totalDeliveries,
    statusCounts,
    deliveryStatusCounts,
    channelCounts,
  };
}

function getControlAlerts(
  statusCounts: AdminNotificationStatusCounts,
  deliveryStatusCounts: AdminNotificationDeliveryStatusCounts,
) {
  const alerts = [];

  if (statusCounts[AdminNotificationStatus.FAILED] > 0) {
    alerts.push({
      id: 'failed-notifications',
      title: 'Failed notifications',
      description:
        'Some notifications have entered the failed state. Review their failure reasons.',
      severity: 'critical' as const,
      count: statusCounts[AdminNotificationStatus.FAILED],
    });
  }

  if (
    deliveryStatusCounts[AdminNotificationDeliveryStatus.FAILED] > 0
  ) {
    alerts.push({
      id: 'failed-deliveries',
      title: 'Failed deliveries',
      description:
        'Some delivery attempts have failed. Review the affected notification deliveries.',
      severity: 'critical' as const,
      count:
        deliveryStatusCounts[AdminNotificationDeliveryStatus.FAILED],
    });
  }

  return alerts;
}

// =============================================================================
// Component
// =============================================================================

export interface NotificationOverviewProps {
  readonly className?: string;
}

export function NotificationOverview({
  className,
}: NotificationOverviewProps) {
  const {
    notifications,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminNotifications();

  const overview = useMemo(
    () => calculateOverview(notifications),
    [notifications],
  );

  const alerts = useMemo(
    () =>
      getControlAlerts(
        overview.statusCounts,
        overview.deliveryStatusCounts,
      ),
    [overview],
  );

  const metrics = [
    {
      id: 'notifications',
      label: 'Total Notifications',
      value: formatNumber(overview.totalNotifications),
      description: 'Retrieved notification records',
    },
    {
      id: 'deliveries',
      label: 'Total Deliveries',
      value: formatNumber(overview.totalDeliveries),
      description: 'Delivery records across notifications',
    },
    {
      id: 'with-deliveries',
      label: 'With Deliveries',
      value: formatNumber(overview.notificationsWithDeliveries),
      description: 'Notifications containing delivery records',
    },
    {
      id: 'without-deliveries',
      label: 'Without Deliveries',
      value: formatNumber(overview.notificationsWithoutDeliveries),
      description: 'Notifications without delivery records',
    },
  ];

  if (isLoading) {
    return (
      <div
        className={cn('flex flex-col gap-4', className)}
        aria-live="polite"
      >
        <Card padding="lg">
          <p className="text-sm text-[var(--foreground-muted)]">
            Loading notification overview...
          </p>
        </Card>
      </div>
    );
  }

  if (isError) {
    return (
      <Card
        padding="lg"
        variant="default"
        className={cn('flex flex-col gap-3', className)}
      >
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Unable to load notification overview
        </h3>

        <p className="text-sm text-[var(--foreground-muted)]">
          {error instanceof Error
            ? error.message
            : 'An unexpected error occurred while retrieving notifications.'}
        </p>

        <div>
          <Button
            type="button"
            variant="outline"
            onClick={() => void refetch()}
          >
            Retry
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className={cn('flex min-w-0 flex-col gap-6', className)}>
      {/* ------------------------------------------------------------------- */}
      {/* Overview Header */}
      {/* ------------------------------------------------------------------- */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            Notification Overview
          </h2>

          <p className="mt-1 text-sm text-[var(--foreground-muted)]">
            Notification and delivery activity from retrieved records.
          </p>
        </div>

        {isFetching ? (
          <span
            className="text-xs text-[var(--foreground-muted)]"
            aria-live="polite"
          >
            Updating...
          </span>
        ) : null}
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Metrics */}
      {/* ------------------------------------------------------------------- */}

      <NotificationMetricGrid
        metrics={metrics}
        columns={4}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Notification and Delivery Summaries */}
      {/* ------------------------------------------------------------------- */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <NotificationSummary
          total={overview.totalNotifications}
          counts={overview.statusCounts}
        />

        <NotificationDeliverySummary
          total={overview.totalDeliveries}
          counts={overview.deliveryStatusCounts}
        />
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Channel Summary and Control Alerts */}
      {/* ------------------------------------------------------------------- */}

      <div className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-2">
        <NotificationChannelSummary
          total={overview.totalDeliveries}
          counts={overview.channelCounts}
        />

        <NotificationControlAlerts alerts={alerts} />
      </div>
    </div>
  );
}

export default NotificationOverview;
