import type { ReactNode } from 'react';

import { Badge } from '@/components/ui';

export interface RoleControlCenterHeaderProps {
  readonly title?: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly actions?: ReactNode;
}

export function RoleControlCenterHeader({
  title = 'Role Management',
  description = 'Manage system roles, lifecycle status, and role assignment eligibility.',
  eyebrow = 'Access Control',
  actions,
}: RoleControlCenterHeaderProps) {
  return (
    <header className="flex flex-col gap-5 border-b border-[var(--border-subtle)] pb-6 lg:flex-row lg:items-start lg:justify-between">
      <div className="min-w-0 space-y-2">
        <Badge variant="brand" size="sm">
          {eyebrow}
        </Badge>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h1>

          <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
            {description}
          </p>
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
}