
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationDateTime,
} from './NotificationDateTime';

export interface NotificationAuditMetadataProps {
  createdAt: string | Date;
  updatedAt: string | Date;
  className?: string;
}

export function NotificationAuditMetadata({
  createdAt,
  updatedAt,
  className,
}: NotificationAuditMetadataProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 sm:grid-cols-2',
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">
          Created
        </span>

        <NotificationDateTime value={createdAt} />
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">
          Last updated
        </span>

        <NotificationDateTime value={updatedAt} />
      </div>
    </div>
  );
}

export default NotificationAuditMetadata;
