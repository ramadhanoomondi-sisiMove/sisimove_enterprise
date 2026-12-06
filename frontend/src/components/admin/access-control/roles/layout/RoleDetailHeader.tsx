import type { ReactNode } from 'react';

import Link from 'next/link';

import { Badge, Button } from '@/components/ui';

import {
  RoleCode,
  RolePublicId,
  RoleStatusBadge,
  RoleSystemBadge,
} from '../shared';

import type { AdminRole } from '@/features/admin/access-control/roles/models';

export interface RoleDetailHeaderProps {
  readonly role: AdminRole;
  readonly backHref: string;
  readonly actions?: ReactNode;}

export function RoleDetailHeader({
  role,
  backHref,
  actions,
}: RoleDetailHeaderProps) {
  return (
    <header className="space-y-5 border-b border-[var(--border-subtle)] pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href={backHref}>
          <Button variant="ghost" size="sm">
            <span aria-hidden="true">←</span>
            Back to roles
          </Button>
        </Link>

        {actions && (
          <div className="flex flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <RoleStatusBadge isActive={role.isActive} />
            <RoleSystemBadge isSystem={role.isSystem} />

            <Badge
              variant={role.canBeAssigned ? 'success' : 'default'}
              size="sm"
            >
              {role.canBeAssigned ? 'Assignable' : 'Not assignable'}
            </Badge>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
              {role.name}
            </h1>

            <RoleCode code={role.code} />
          </div>

          {role.description && (
            <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
              {role.description}
            </p>
          )}

          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--foreground-muted)]">
              Role public ID
            </p>

            <RolePublicId publicId={role.publicId} />
          </div>
        </div>
      </div>
    </header>
  );
}