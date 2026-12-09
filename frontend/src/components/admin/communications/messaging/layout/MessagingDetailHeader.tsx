// src/components/admin/messaging/layout/MessagingDetailHeader.tsx

import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingDetailHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string;
  description?: string;
  backAction?: ReactNode;
  metadata?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
}

export function MessagingDetailHeader({
  title,
  description,
  backAction,
  metadata,
  status,
  actions,
  className,
  ...props
}: MessagingDetailHeaderProps) {
  return (
    <header
      {...props}
      className={cn('min-w-0 space-y-4', className)}
    >
      {backAction && (
        <div>{backAction}</div>
      )}

      <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h1 className="break-words text-xl font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
              {title}
            </h1>

            {status}
          </div>

          {description && (
            <p className="mt-1 text-sm leading-6 text-[var(--foreground-secondary)]">
              {description}
            </p>
          )}

          {metadata && (
            <div className="mt-3 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--foreground-muted)]">
              {metadata}
            </div>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}