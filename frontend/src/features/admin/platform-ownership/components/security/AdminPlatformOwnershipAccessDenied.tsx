
'use client';

import { ShieldX } from 'lucide-react';

import { ErrorState } from '@/components/ui';

export interface AdminPlatformOwnershipAccessDeniedProps {
  title?: string;
  description?: string;
  className?: string;
}

export function AdminPlatformOwnershipAccessDenied({
  title = 'Access denied',
  description = 'You do not have permission to access this platform ownership resource. If you believe this is an error, contact an authorized platform administrator.',
  className,
}: AdminPlatformOwnershipAccessDeniedProps) {
  return (
    <ErrorState
      icon={<ShieldX className="h-6 w-6" />}
      title={title}
      description={description}
      className={className}
    />
  );
}
