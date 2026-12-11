import {
  Card,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationDateTime,
} from '../../shared';

export interface NotificationPreferenceAuditInformationProps {
  createdAt: string;
  updatedAt: string;
  className?: string;
}

export function NotificationPreferenceAuditInformation({
  createdAt,
  updatedAt,
  className,
}: NotificationPreferenceAuditInformationProps) {
  return (
    <Card
      variant="outlined"
      padding="md"
      className={cn(
        'flex flex-col gap-4',
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-foreground">
          Audit information
        </h3>

        <p className="text-sm text-muted-foreground">
          Record creation and modification history.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">
            Created at
          </span>

          <NotificationDateTime
            value={createdAt}
          />
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-muted-foreground">
            Last updated
          </span>

          <NotificationDateTime
            value={updatedAt}
          />
        </div>
      </div>
    </Card>
  );
}

export default NotificationPreferenceAuditInformation;