import {
  cn,
} from '@/foundation/utils/cn';

import {
  NotificationEventReference,
} from '../shared/NotificationEventReference';

import {
  NotificationResourceReference,
} from '../shared/NotificationResourceReference';

export interface NotificationReferenceSummaryProps {
  eventType?: string | null;
  eventPublicId?: string | null;
  referenceType?: string | null;
  referencePublicId?: string | null;
  className?: string;
}

export function NotificationReferenceSummary({
  eventType,
  eventPublicId,
  referenceType,
  referencePublicId,
  className,
}: NotificationReferenceSummaryProps) {
  const hasEventReference = Boolean(
    eventType || eventPublicId,
  );

  const hasResourceReference = Boolean(
    referenceType || referencePublicId,
  );

  if (!hasEventReference && !hasResourceReference) {
    return null;
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4',
        hasEventReference && hasResourceReference
          && 'sm:grid-cols-2',
        className,
      )}
    >
      {hasEventReference && (
        <NotificationEventReference
          eventType={eventType}
          eventPublicId={eventPublicId}
        />
      )}

      {hasResourceReference && (
        <NotificationResourceReference
          referenceType={referenceType}
          referencePublicId={referencePublicId}
        />
      )}
    </div>
  );
}

export default NotificationReferenceSummary;