
import Link from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface NotificationTabItem {
  id: string;
  label: string;
  href: string;
  icon?: ReactNode;
  count?: number;
  disabled?: boolean;
}

export interface NotificationTabNavigationProps {
  items: NotificationTabItem[];
  activeTabId: string;
  ariaLabel?: string;
  className?: string;
}

export function NotificationTabNavigation({
  items,
  activeTabId,
  ariaLabel = 'Notification sections',
  className,
}: NotificationTabNavigationProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={cn('w-full overflow-x-auto', className)}
    >
      <div
        role="tablist"
        className="flex min-w-max items-center gap-1 border-b border-border"
      >
        {items.map((item) => {
          const isActive = item.id === activeTabId;

          return (
            <Link
              key={item.id}
              href={item.href}
              role="tab"
              aria-selected={isActive}
              aria-disabled={item.disabled || undefined}
              tabIndex={item.disabled ? -1 : 0}
              className={cn(
                'inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
                item.disabled && 'pointer-events-none opacity-50',
              )}
            >
              {item.icon}

              <span>{item.label}</span>

              {typeof item.count === 'number' ? (
                <span
                  className={cn(
                    'rounded-full px-2 py-0.5 text-xs',
                    isActive
                      ? 'bg-primary/10 text-primary'
                      : 'bg-muted text-muted-foreground',
                  )}
                >
                  {item.count}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default NotificationTabNavigation;
