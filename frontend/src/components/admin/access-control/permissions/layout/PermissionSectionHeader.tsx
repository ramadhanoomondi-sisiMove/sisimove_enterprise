import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface PermissionSectionHeaderProps
  extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PermissionSectionHeader({
  title,
  description,
  actions,
  className,
  ...props
}: PermissionSectionHeaderProps) {
  return (
    <div
      {...props}
      className={cn(
        'flex flex-col gap-3',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-1">
        <h2 className="text-base font-semibold text-[var(--foreground)]">
          {title}
        </h2>

        {description ? (
          <p className="text-sm leading-5 text-[var(--foreground-secondary)]">
            {description}
          </p>
        ) : null}
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      ) : null}
    </div>
  );
}