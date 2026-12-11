
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationPublicId,
} from './NotificationPublicId';

export interface NotificationMemberReferenceProps {
  memberPublicId: string;
  className?: string;
}

export function NotificationMemberReference({
  memberPublicId,
  className,
}: NotificationMemberReferenceProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1',
        className,
      )}
    >
      <span className="text-xs text-muted-foreground">
        Recipient
      </span>

      <NotificationPublicId publicId={memberPublicId} />
    </div>
  );
}

export default NotificationMemberReference;
