import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface PermissionControlCenterHeaderProps
  extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  eyebrow?: string;
  actions?: ReactNode;
}

export function PermissionControlCenterHeader({
  title = 'Permission Control Center',
  description = 'Manage system permissions, access capabilities and assignment eligibility.',
  eyebrow = 'Access Control',
  actions,
  className,
  ...props
}: PermissionControlCenterHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex flex-col gap-4',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
          {eyebrow}
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {title}
        </h1>

        <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-secondary)]">
          {description}
        </p>
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      ) : null}
    </header>
  );
}