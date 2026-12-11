
import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationContentPreviewProps {
  title: string;
  body: string;
  className?: string;
}

export function NotificationContentPreview({
  title,
  body,
  className,
}: NotificationContentPreviewProps) {
  return (
    <div
      className={cn(
        'flex min-w-0 flex-col gap-1',
        className,
      )}
    >
      <p className="truncate text-sm font-semibold text-foreground">
        {title}
      </p>

      <p className="line-clamp-2 whitespace-pre-wrap break-words text-sm text-muted-foreground">
        {body}
      </p>
    </div>
  );
}

export default NotificationContentPreview;
