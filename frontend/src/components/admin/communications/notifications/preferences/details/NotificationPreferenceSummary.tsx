import {
  Badge,
  Card,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import type {
  AdminNotificationPreference,
} from '@/features/admin/communications/notifications/models';

export interface NotificationPreferenceSummaryProps {
  preference: AdminNotificationPreference;
  className?: string;
}

export function NotificationPreferenceSummary({
  preference,
  className,
}: NotificationPreferenceSummaryProps) {
  const statusLabel = preference.areAllEnabled
    ? 'All enabled'
    : preference.areAllDisabled
      ? 'All disabled'
      : 'Partially enabled';

  const statusVariant = preference.areAllEnabled
    ? 'success'
    : preference.areAllDisabled
      ? 'warning'
      : 'outline';

  return (
    <Card
      variant="muted"
      padding="md"
      className={cn(
        'flex flex-col gap-3',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-foreground">
            Preference summary
          </h3>

          <p className="text-xs text-muted-foreground">
            Notification delivery preferences for this member.
          </p>
        </div>

        <Badge
          variant={statusVariant}
          size="sm"
        >
          {statusLabel}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div>
          <p className="text-xs text-muted-foreground">
            Enabled
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
            {preference.enabledPreferenceCount}
          </p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">
            Disabled
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
            {preference.disabledPreferenceCount}
          </p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-xs text-muted-foreground">
            Total categories
          </p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-foreground">
            {preference.enabledPreferenceCount
              + preference.disabledPreferenceCount}
          </p>
        </div>
      </div>
    </Card>
  );
}

export default NotificationPreferenceSummary;