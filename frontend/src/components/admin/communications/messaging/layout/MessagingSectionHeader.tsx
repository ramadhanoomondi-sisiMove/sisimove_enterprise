// src/components/admin/messaging/layout/MessagingSectionHeader.tsx

import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingSectionHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string;
  description?: string;
  actions?: ReactNode;
  supportingContent?: ReactNode;
}

export function MessagingSectionHeader({
  title,
  description,
  actions,
  supportingContent,
  className,
  ...props
}: MessagingSectionHeaderProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex min-w-0 flex-col gap-3',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            {title}
          </h2>

          {supportingContent}
        </div>

        {description && (
          <p className="mt-1 text-sm leading-5 text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}