
'use client';

import type { ReactNode } from 'react';

import { ShieldCheck } from 'lucide-react';

import {
  EmptyState,
  type EmptyStateAction,
} from '@/components/ui';

export interface AdminPlatformOwnershipEmptyStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: EmptyStateAction;
  className?: string;
}

/**
 * Empty state for Admin Platform Ownership resources.
 */
export function AdminPlatformOwnershipEmptyState({
  title = 'No ownership records found',
  description = 'There are currently no platform ownership records to display.',
  icon,
  action,
  className,
}: AdminPlatformOwnershipEmptyStateProps) {
  return (
    <EmptyState
      icon={icon ?? <ShieldCheck className="h-6 w-6" />}
      title={title}
      description={description}
      primaryAction={action}
      className={className}
    />
  );
}
