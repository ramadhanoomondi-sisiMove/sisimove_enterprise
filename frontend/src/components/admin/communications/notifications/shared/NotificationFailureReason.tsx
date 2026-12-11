
import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationFailureReasonProps {
  reason?: string | null;
  className?: string;
}

export function NotificationFailureReason({
  reason,
  className,
}: NotificationFailureReasonProps) {
  if (!reason?.trim()) {
    return null;
  }

  return (
    <div
      role="alert"
      className={cn(
        'rounded-md border border-destructive/30 bg-destructive/5 p-3',
        className,
      )}
    >
      <p className="mb-1 text-xs font-semibold text-destructive">
        Failure reason
      </p>

      <p className="whitespace-pre-wrap break-words text-sm text-foreground">
        {reason}
      </p>
    </div>
  );
}

export default NotificationFailureReason;
