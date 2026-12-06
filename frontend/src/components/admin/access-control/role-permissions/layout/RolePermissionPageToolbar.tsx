import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface RolePermissionPageToolbarProps {
  children?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function RolePermissionPageToolbar({
  children,
  actions,
  className,
}: RolePermissionPageToolbarProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
        {children}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}