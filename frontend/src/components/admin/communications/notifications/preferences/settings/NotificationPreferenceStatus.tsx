
import {
  Badge,
} from '@/components/ui';

export interface NotificationPreferenceStatusProps {
  enabled: boolean;
  className?: string;
}

export function NotificationPreferenceStatus({
  enabled,
  className,
}: NotificationPreferenceStatusProps) {
  return (
    <Badge
      variant="outline"
      size="sm"
      className={className}
    >
      {enabled ? 'Enabled' : 'Disabled'}
    </Badge>
  );
}

export default NotificationPreferenceStatus;
