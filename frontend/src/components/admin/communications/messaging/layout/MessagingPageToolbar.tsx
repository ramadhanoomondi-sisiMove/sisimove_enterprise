// src/components/admin/messaging/layout/MessagingPageToolbar.tsx

import type { HTMLAttributes, ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingPageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function MessagingPageToolbar({
  leading,
  trailing,
  children,
  className,
  ...props
}: MessagingPageToolbarProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex min-w-0 flex-col gap-3',
        'rounded-[var(--radius-lg)] border border-[var(--border)]',
        'bg-[var(--surface)] p-3 sm:p-4',
        'lg:flex-row lg:items-center lg:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
        {leading}
        {children}
      </div>

      {trailing && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {trailing}
        </div>
      )}
    </div>
  );
}