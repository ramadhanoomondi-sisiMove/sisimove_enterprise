// -----------------------------------------------------------------------------
// sisiMove — Notification Body
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the notification message.
// - Preserve intentional line breaks.
// - Support long notification content.
// - Remain independent of notification data retrieval.
//
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationBodyProps {
  readonly body: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationBody({
  body,
  className,
}: NotificationBodyProps) {
  return (
    <p
      className={cn(
        'min-w-0',
        'whitespace-pre-wrap',
        'break-words',
        'text-sm',
        'leading-6',
        'text-[var(--foreground-secondary)]',
        className,
      )}
    >
      {body}
    </p>
  );
}

export default NotificationBody;