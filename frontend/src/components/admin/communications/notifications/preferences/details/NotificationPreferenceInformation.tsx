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

export interface NotificationPreferenceInformationProps {
  preference: AdminNotificationPreference;
  className?: string;
}

export function NotificationPreferenceInformation({
  preference,
  className,
}: NotificationPreferenceInformationProps) {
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
      variant="outlined"
      padding="md"
      className={cn(
        'flex flex-col gap-4',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-foreground">
            Preference information
          </h3>

          <p className="text-sm text-muted-foreground">
            Current notification preference configuration.
          </p>
        </div>

        <Badge
          variant={statusVariant}
          size="sm"
        >
          {statusLabel}
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-muted-foreground">
            Enabled categories
          </p>

          <p className="mt-1 text-xl font-semibold tabular-nums text-foreground">
            {preference.enabledPreferenceCount}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-muted-foreground">
            Disabled categories
          </p>

          <p className="mt-1 text-xl font-semibold tabular-nums text-foreground">
            {preference.disabledPreferenceCount}
          </p>
        </div>

        <div className="rounded-[var(--radius-md)] bg-[var(--background-muted)] p-3">
          <p className="text-xs text-muted-foreground">
            Total categories
          </p>

          <p className="mt-1 text-xl font-semibold tabular-nums text-foreground">
            {preference.enabledPreferenceCount
              + preference.disabledPreferenceCount}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Badge
          variant={preference.hasEnabledPreferences ? 'success' : 'outline'}
          size="sm"
        >
          {preference.hasEnabledPreferences
            ? 'Has enabled preferences'
            : 'No enabled preferences'}
        </Badge>

        {preference.areAllEnabled && (
          <Badge variant="success" size="sm">
            All categories enabled
          </Badge>
        )}

        {preference.areAllDisabled && (
          <Badge variant="warning" size="sm">
            All categories disabled
          </Badge>
        )}
      </div>
    </Card>
  );
}

export default NotificationPreferenceInformation;