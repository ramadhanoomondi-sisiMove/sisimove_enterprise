
import Link from 'next/link';

import { cn } from '@/foundation/utils/cn';

export interface NotificationBreadcrumbItem {
  id: string;
  label: string;
  href?: string;
}

export interface NotificationBreadcrumbsProps {
  items: NotificationBreadcrumbItem[];
  ariaLabel?: string;
  className?: string;
}

export function NotificationBreadcrumbs({
  items,
  ariaLabel = 'Breadcrumb',
  className,
}: NotificationBreadcrumbsProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={cn('min-w-0', className)}
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li
              key={item.id}
              className="inline-flex min-w-0 items-center gap-2"
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="text-muted-foreground"
                >
                  /
                </span>
              ) : null}

              {item.href && !isCurrent ? (
                <Link
                  href={item.href}
                  className="truncate text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'truncate',
                    isCurrent
                      ? 'font-medium text-foreground'
                      : 'text-muted-foreground',
                  )}
                >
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

export default NotificationBreadcrumbs;
