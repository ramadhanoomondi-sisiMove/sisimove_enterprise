// -----------------------------------------------------------------------------
// sisiMove — Notification Content
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Compose the notification title and body.
// - Provide a consistent content layout.
// - Delegate typography to the dedicated primitives.
// - Remain independent of API and business logic.
//
// -----------------------------------------------------------------------------

import { cn } from '@/foundation/utils/cn';

import {
  NotificationTitle,
} from './NotificationTitle';

import {
  NotificationBody,
} from './NotificationBody';

// =============================================================================
// Types
// =============================================================================

export interface NotificationContentProps {
  readonly title: string;
  readonly body: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationContent({
  title,
  body,
  className,
}: NotificationContentProps) {
  return (
    <div
      className={cn(
        'flex',
        'min-w-0',
        'flex-col',
        'gap-2',
        className,
      )}
    >
      <NotificationTitle title={title} />

      <NotificationBody body={body} />
    </div>
  );
}

export default NotificationContent;