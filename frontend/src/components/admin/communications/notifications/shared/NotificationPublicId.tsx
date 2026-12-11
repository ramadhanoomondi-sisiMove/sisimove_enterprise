
import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationPublicIdProps {
  publicId: string;
  className?: string;
}

export function NotificationPublicId({
  publicId,
  className,
}: NotificationPublicIdProps) {
  return (
    <span
      title={publicId}
      className={cn(
        'font-mono text-xs text-muted-foreground',
        className,
      )}
    >
      {publicId}
    </span>
  );
}

export default NotificationPublicId;
