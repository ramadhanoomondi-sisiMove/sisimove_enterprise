import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

import { cn } from '@/foundation/utils/cn';

import {
  PermissionPublicId,
  PermissionStatusBadge,
} from '../shared';

export interface PermissionDetailHeaderProps
  extends HTMLAttributes<HTMLDivElement> {
  name: string;
  publicId: string;
  isActive: boolean;
  description?: string;
  actions?: ReactNode;
}

export function PermissionDetailHeader({
  name,
  publicId,
  isActive,
  description,
  actions,
  className,
  ...props
}: PermissionDetailHeaderProps) {
  return (
    <header
      {...props}
      className={cn(
        'flex flex-col gap-4',
        'sm:flex-row sm:items-start sm:justify-between',
        className,
      )}
    >
      <div className="min-w-0 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <PermissionStatusBadge isActive={isActive} />

          <PermissionPublicId publicId={publicId} />
        </div>

        <div className="space-y-1">
          <h1 className="break-words text-2xl font-semibold tracking-tight text-[var(--foreground)]">
            {name}
          </h1>

          {description ? (
            <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-secondary)]">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      {actions ? (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      ) : null}
    </header>
  );
}