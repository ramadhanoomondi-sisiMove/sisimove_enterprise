
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationPublicId,
} from './NotificationPublicId';

export interface NotificationEventReferenceProps {
  eventType?: string | null;
  eventPublicId?: string | null;
  className?: string;
}

export function NotificationEventReference({
  eventType,
  eventPublicId,
  className,
}: NotificationEventReferenceProps) {
  if (!eventType && !eventPublicId) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1',
        className,
      )}
    >
      <span className="text-xs text-muted-foreground">
        Related event
      </span>

      {eventType && (
        <span className="text-sm font-medium">
          {eventType}
        </span>
      )}

      {eventPublicId && (
        <NotificationPublicId publicId={eventPublicId} />
      )}
    </div>
  );
}

export default NotificationEventReference;
