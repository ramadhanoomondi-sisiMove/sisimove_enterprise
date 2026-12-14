
'use client';

import type { ReactNode } from 'react';

import { Badge } from '@/components/ui';

export interface AdminPlatformOwnershipSectionHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  badgeLabel?: string;
  badgeVariant?: 'default' | 'brand' | 'success' | 'warning' | 'danger' | 'outline';
  actions?: ReactNode;
  className?: string;
}

/**
 * Shared section header for Admin Platform Ownership pages.
 */
export function AdminPlatformOwnershipSectionHeader({
  title,
  description,
  eyebrow,
  badgeLabel,
  badgeVariant = 'default',
  actions,
  className,
}: AdminPlatformOwnershipSectionHeaderProps) {
  return (
    <div
      className={[
        'flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between',
        className ?? '',
      ].join(' ')}
    >
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-muted)]">
            {eyebrow}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
            {title}
          </h2>

          {badgeLabel && (
            <Badge variant={badgeVariant} size="sm">
              {badgeLabel}
            </Badge>
          )}
        </div>

        {description && (
          <p className="mt-1 max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
            {description}
          </p>
        )}
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
