
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface NotificationDetailHeaderProps {
  title: string;
  description?: string;
  metadata?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function NotificationDetailHeader({
  title,
  description,
  metadata,
  status,
  actions,
  className,
}: NotificationDetailHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-4 border-b border-border pb-5',
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-foreground">
              {title}
            </h1>

            {status}
          </div>

          {description ? (
            <p className="max-w-3xl text-sm text-muted-foreground">
              {description}
            </p>
          ) : null}

          {metadata ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              {metadata}
            </div>
          ) : null}
        </div>

        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        ) : null}
      </div>
    </header>
  );
}

export default NotificationDetailHeader;
