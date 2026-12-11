
import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationPublicId,
} from './NotificationPublicId';

export interface NotificationResourceReferenceProps {
  referenceType?: string | null;
  referencePublicId?: string | null;
  className?: string;
}

export function NotificationResourceReference({
  referenceType,
  referencePublicId,
  className,
}: NotificationResourceReferenceProps) {
  if (!referenceType && !referencePublicId) {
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
        Related resource
      </span>

      {referenceType && (
        <span className="text-sm font-medium">
          {referenceType}
        </span>
      )}

      {referencePublicId && (
        <NotificationPublicId publicId={referencePublicId} />
      )}
    </div>
  );
}

export default NotificationResourceReference;
