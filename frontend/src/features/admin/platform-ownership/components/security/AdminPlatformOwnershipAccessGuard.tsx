
'use client';

import type { ReactNode } from 'react';

import { Spinner } from '@/components/ui';

import { AdminPlatformOwnershipAccessDenied } from './AdminPlatformOwnershipAccessDenied';

export interface AdminPlatformOwnershipAccessGuardProps {
  children: ReactNode;
  isAuthorized: boolean;
  isLoading?: boolean;
  loadingLabel?: string;
  deniedTitle?: string;
  deniedDescription?: string;
  fallback?: ReactNode;
  className?: string;
}

export function AdminPlatformOwnershipAccessGuard({
  children,
  isAuthorized,
  isLoading = false,
  loadingLabel = 'Verifying platform ownership access',
  deniedTitle,
  deniedDescription,
  fallback,
  className,
}: AdminPlatformOwnershipAccessGuardProps) {
  if (isLoading) {
    return (
      <div
        className={[
          'flex',
          'min-h-40',
          'w-full',
          'flex-col',
          'items-center',
          'justify-center',
          'gap-3',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        role="status"
        aria-live="polite"
      >
        <Spinner size="md" label={loadingLabel} />
        <p className="text-sm text-[var(--foreground-muted)]">
          {loadingLabel}
        </p>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <>
        {fallback ?? (
          <AdminPlatformOwnershipAccessDenied
            title={deniedTitle}
            description={deniedDescription}
            className={className}
          />
        )}
      </>
    );
  }

  return <>{children}</>;
}
