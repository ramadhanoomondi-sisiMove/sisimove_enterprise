
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface NotificationPageToolbarProps {
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function NotificationPageToolbar({
  children,
  actions,
  className,
}: NotificationPageToolbarProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 rounded-lg border border-border bg-card p-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      {children ? (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
          {children}
        </div>
      ) : null}

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          {actions}
        </div>
      ) : null}
    </div>
  );
}

export default NotificationPageToolbar;
