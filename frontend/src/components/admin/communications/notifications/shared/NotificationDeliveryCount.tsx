
import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationDeliveryCountProps {
  deliveryCount: number;
  hasDeliveries: boolean;
  className?: string;
}

export function NotificationDeliveryCount({
  deliveryCount,
  hasDeliveries,
  className,
}: NotificationDeliveryCountProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-sm text-muted-foreground',
        className,
      )}
    >
      <span className="font-medium tabular-nums text-foreground">
        {deliveryCount}
      </span>

      <span>
        {hasDeliveries ? 'deliveries' : 'no deliveries'}
      </span>
    </span>
  );
}

export default NotificationDeliveryCount;
