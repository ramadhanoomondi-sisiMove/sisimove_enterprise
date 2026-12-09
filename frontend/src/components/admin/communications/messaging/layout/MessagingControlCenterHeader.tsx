// src/components/admin/messaging/layout/MessagingControlCenterHeader.tsx

import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingControlCenterHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function MessagingControlCenterHeader({
  eyebrow = 'ADMINISTRATION',
  title,
  description,
  actions,
  className,
  ...props
}: MessagingControlCenterHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex min-w-0 flex-col gap-4',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--foreground-muted)]">
            {eyebrow}
          </p>
        )}

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="mt-2 max-w-3xl text-sm leading-6 text-[var(--foreground-secondary)]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}