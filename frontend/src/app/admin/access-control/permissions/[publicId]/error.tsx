
'use client';

import {
  ErrorState,
} from '@/components/ui';

import {
  PermissionPageContainer,
} from '@/components/admin/access-control/permissions/layout';

// =============================================================================
// Error
// =============================================================================

export interface AdminPermissionDetailsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

export default function AdminPermissionDetailsError({
  error,
  reset,
}: AdminPermissionDetailsErrorProps) {
  return (
    <PermissionPageContainer className="py-6">
      <div className="space-y-4">
        <ErrorState
          title="Unable to display permission details"
          description={
            error.message ||
            'An unexpected error occurred while displaying permission information.'
          }
          retryAction={{
            label: 'Try again',
            onClick: reset,
          }}
        />

        {error.digest ? (
          <p className="text-center text-xs text-[var(--foreground-muted)]">
            Error reference: {error.digest}
          </p>
        ) : null}
      </div>
    </PermissionPageContainer>
  );
}
