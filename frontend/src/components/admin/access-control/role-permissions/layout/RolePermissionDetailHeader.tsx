
import type { ReactNode } from 'react';
import Link from 'next/link';

import { Button } from '@/components/ui';
import { cn } from '@/foundation/utils/cn';

export interface RolePermissionDetailHeaderProps {
  title: string;
  description?: string;
  backHref: string;
  backLabel?: string;
  actions?: ReactNode;
  className?: string;
}

export function RolePermissionDetailHeader({
  title,
  description,
  backHref,
  backLabel = 'Back to role permissions',
  actions,
  className,
}: RolePermissionDetailHeaderProps) {
  return (
    <header className={cn('space-y-5', className)}>
      <Link
        href={backHref}
        className="inline-flex"
        aria-label={backLabel}
      >
        <Button
          variant="ghost"
          size="sm"
          leadingIcon={<span aria-hidden="true">←</span>}
          className="px-2"
        >
          {backLabel}
        </Button>
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {title}
          </h1>

          {description ? (
            <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-secondary)]">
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
    </header>
  );
}
