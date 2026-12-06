import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface RolePermissionControlCenterHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
  className?: string;
}

export function RolePermissionControlCenterHeader({
  title,
  description,
  eyebrow = 'ACCESS CONTROL',
  actions,
  className,
}: RolePermissionControlCenterHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
            {eyebrow}
          </p>
        )}

        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {title}
        </h1>

        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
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