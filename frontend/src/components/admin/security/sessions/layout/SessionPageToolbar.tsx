import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface SessionPageToolbarProps {
  readonly children?: ReactNode;
  readonly actions?: ReactNode;
  readonly className?: string;
  readonly contentClassName?: string;
}

export function SessionPageToolbar({
  children,
  actions,
  className,
  contentClassName,
}: SessionPageToolbarProps) {
  if (!children && !actions) {
    return null;
  }

  return (
    <div
      className={cn(
        'flex',
        'flex-col',
        'gap-3',
        'sm:flex-row',
        'sm:items-center',
        'sm:justify-between',
        className,
      )}
    >
      {children && (
        <div
          className={cn(
            'flex',
            'min-w-0',
            'flex-1',
            'flex-wrap',
            'items-center',
            'gap-3',
            contentClassName,
          )}
        >
          {children}
        </div>
      )}

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}