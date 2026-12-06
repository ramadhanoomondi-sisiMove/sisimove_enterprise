import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface PermissionPageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function PermissionPageToolbar({
  leading,
  trailing,
  children,
  className,
  ...props
}: PermissionPageToolbarProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-3',
        'sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
        {leading}
        {children}
      </div>

      {trailing ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {trailing}
        </div>
      ) : null}
    </div>
  );
}