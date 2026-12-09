// src/components/admin/messaging/layout/MessagingTabNavigation.tsx

import Link from 'next/link';

import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingTabItem {
  readonly label: string;
  readonly href: string;
  readonly count?: number;
  readonly disabled?: boolean;
}

export interface MessagingTabNavigationProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: readonly MessagingTabItem[];
  activeHref: string;
  ariaLabel?: string;
}

export function MessagingTabNavigation({
  items,
  activeHref,
  ariaLabel = 'Messaging sections',
  className,
  ...props
}: MessagingTabNavigationProps) {
  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={cn(
        'min-w-0 border-b border-[var(--border)]',
        className,
      )}
    >
      <div className="-mb-px flex min-w-0 gap-5 overflow-x-auto">
        {items.map((item) => {
          const isActive = item.href === activeHref;

          const tabClassName = cn(
            'inline-flex min-h-11 items-center gap-2',
            'border-b-2 px-1 text-sm font-medium transition-colors',
            isActive
              ? 'border-[var(--brand)] text-[var(--brand)]'
              : 'border-transparent text-[var(--foreground-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]',
          );

          return (
            <div key={item.href} className="shrink-0">
              {item.disabled ? (
                <span
                  aria-disabled="true"
                  className={cn(
                    tabClassName,
                    'cursor-not-allowed text-[var(--foreground-subtle)]',
                  )}
                >
                  {item.label}
                  {item.count !== undefined && (
                    <span className="rounded-full bg-[var(--background-muted)] px-2 py-0.5 text-xs tabular-nums">
                      {item.count}
                    </span>
                  )}
                </span>
              ) : (
                <Link
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    tabClassName,
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2',
                  )}
                >
                  {item.label}

                  {item.count !== undefined && (
                    <span
                      className={cn(
                        'rounded-full px-2 py-0.5 text-xs tabular-nums',
                        isActive
                          ? 'bg-[var(--background-brand)] text-[var(--brand)]'
                          : 'bg-[var(--background-muted)] text-[var(--foreground-muted)]',
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}