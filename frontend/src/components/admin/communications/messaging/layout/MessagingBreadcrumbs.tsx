// src/components/admin/messaging/layout/MessagingBreadcrumbs.tsx

import Link from 'next/link';

import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingBreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

export interface MessagingBreadcrumbsProps
  extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  items: readonly MessagingBreadcrumbItem[];
  ariaLabel?: string;
}

export function MessagingBreadcrumbs({
  items,
  ariaLabel = 'Breadcrumb',
  className,
  ...props
}: MessagingBreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      {...props}
      aria-label={ariaLabel}
      className={cn('min-w-0', className)}
    >
      <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li
              key={`${item.label}-${index}`}
              className="flex min-w-0 items-center gap-2"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="select-none text-[var(--foreground-subtle)]"
                >
                  /
                </span>
              )}

              {isCurrent ? (
                <span
                  aria-current="page"
                  className="truncate font-medium text-[var(--foreground)]"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <Link
                  href={item.href}
                  className={cn(
                    'truncate text-[var(--foreground-muted)]',
                    'transition-colors hover:text-[var(--brand)]',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] focus-visible:ring-offset-2',
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span className="truncate text-[var(--foreground-muted)]">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}