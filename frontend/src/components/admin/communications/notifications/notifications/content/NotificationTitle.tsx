// -----------------------------------------------------------------------------
// sisiMove — Notification Title
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the notification title.
// - Maintain consistent notification typography.
// - Support optional composition styling.
// - Remain independent of notification data retrieval.
//
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface NotificationTitleProps {
  readonly title: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationTitle({
  title,
  className,
}: NotificationTitleProps) {
  return (
    <h2
      className={cn(
        'min-w-0',
        'break-words',
        'text-base',
        'font-semibold',
        'leading-6',
        'text-[var(--foreground)]',
        className,
      )}
    >
      {title}
    </h2>
  );
}

export default NotificationTitle;