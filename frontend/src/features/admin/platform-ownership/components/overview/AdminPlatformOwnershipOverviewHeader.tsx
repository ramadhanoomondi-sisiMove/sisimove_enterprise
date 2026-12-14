
'use client';

import type { ReactNode } from 'react';

import { ShieldCheck } from 'lucide-react';

import { AdminPlatformOwnershipSectionHeader } from '../shared';

export interface AdminPlatformOwnershipOverviewHeaderProps {
  actions?: ReactNode;
  className?: string;
}

export function AdminPlatformOwnershipOverviewHeader({
  actions,
  className,
}: AdminPlatformOwnershipOverviewHeaderProps) {
  return (
    <AdminPlatformOwnershipSectionHeader
      eyebrow="Platform security"
      title="Platform ownership"
      description="Review the designated platform owner, ownership protection status, change requests, and ownership audit activity."
      badgeLabel="Protected resource"
      badgeVariant="brand"
      actions={
        <div className="flex items-center gap-2">
          <ShieldCheck
            aria-hidden="true"
            className="h-4 w-4 text-[var(--success)]"
          />
          {actions}
        </div>
      }
      className={className}
    />
  );
}
