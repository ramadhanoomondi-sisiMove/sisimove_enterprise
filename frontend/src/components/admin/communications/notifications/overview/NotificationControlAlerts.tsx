
import { Card } from '@/components/ui';

import { formatNumber } from '@/foundation';
import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export type NotificationControlAlertSeverity =
  | 'critical'
  | 'warning'
  | 'info';

export interface NotificationControlAlert {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly severity: NotificationControlAlertSeverity;
  readonly count?: number;
}

export interface NotificationControlAlertsProps {
  readonly alerts: NotificationControlAlert[];
  readonly className?: string;
}

// =============================================================================
// Configuration
// =============================================================================

const severityConfig: Record<
  NotificationControlAlertSeverity,
  {
    readonly label: string;
    readonly indicatorClass: string;
    readonly containerClass: string;
    readonly role: 'alert' | 'status';
  }
> = {
  critical: {
    label: 'Critical',
    indicatorClass: 'bg-red-500',
    containerClass:
      'border-red-500/20 bg-red-500/5',
    role: 'alert',
  },
  warning: {
    label: 'Warning',
    indicatorClass: 'bg-amber-500',
    containerClass:
      'border-amber-500/20 bg-amber-500/5',
    role: 'status',
  },
  info: {
    label: 'Information',
    indicatorClass: 'bg-blue-500',
    containerClass:
      'border-blue-500/20 bg-blue-500/5',
    role: 'status',
  },
};

// =============================================================================
// Component
// =============================================================================

export function NotificationControlAlerts({
  alerts,
  className,
}: NotificationControlAlertsProps) {
  return (
    <Card
      padding="md"
      variant="default"
      className={cn('flex min-w-0 flex-col gap-4', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Notification Control Alerts
          </h3>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            Operational conditions requiring attention
          </p>
        </div>

        <span className="rounded-full bg-[var(--background-muted)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)]">
          {formatNumber(alerts.length)}
        </span>
      </div>

      {alerts.length === 0 ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] px-4 py-6 text-center">
          <p className="text-sm font-medium text-[var(--foreground)]">
            No active alerts
          </p>

          <p className="mt-1 text-xs text-[var(--foreground-muted)]">
            No notification control issues have been reported.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {alerts.map((alert) => {
            const config = severityConfig[alert.severity];

            return (
              <div
                key={alert.id}
                role={config.role}
                className={cn(
                  'flex min-w-0 items-start gap-3 rounded-lg border p-3',
                  config.containerClass,
                )}
              >
                <span
                  className={cn(
                    'mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full',
                    config.indicatorClass,
                  )}
                  aria-hidden="true"
                />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                      {alert.title}
                    </p>

                    <span className="text-xs text-[var(--foreground-muted)]">
                      {config.label}
                    </span>
                  </div>

                  <p className="mt-1 text-sm leading-relaxed text-[var(--foreground-muted)]">
                    {alert.description}
                  </p>
                </div>

                {alert.count !== undefined ? (
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-[var(--foreground)]">
                    {formatNumber(alert.count)}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export default NotificationControlAlerts;
