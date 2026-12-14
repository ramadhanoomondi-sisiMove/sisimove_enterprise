
'use client';

import { FileClock } from 'lucide-react';

import { AdminPlatformOwnershipSectionHeader } from '../shared';

export interface AdminPlatformOwnershipChangeRequestHeaderProps {
  totalRequests?: number;
  actions?: React.ReactNode;
  className?: string;
}

export function AdminPlatformOwnershipChangeRequestHeader({
  totalRequests,
  actions,
  className,
}: AdminPlatformOwnershipChangeRequestHeaderProps) {
  return (
    <AdminPlatformOwnershipSectionHeader
      eyebrow="Platform governance"
      title="Ownership change requests"
      description="Review, assess, and record decisions on requests to change the designated platform owner."
      badgeLabel={
        totalRequests === undefined
          ? 'Change requests'
          : `${totalRequests.toLocaleString()} requests`
      }
      badgeVariant="brand"
      actions={
        <div className="flex items-center gap-2">
          <FileClock
            aria-hidden="true"
            className="h-4 w-4 text-[var(--foreground-muted)]"
          />
          {actions}
        </div>
      }
      className={className}
    />
  );
}
