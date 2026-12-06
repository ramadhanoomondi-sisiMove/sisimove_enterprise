
'use client';

import {
  useEffect,
} from 'react';

import {
  RolePermissionPageContainer,
} from '@/components/admin/access-control/role-permissions/layout';

import {
  RolePermissionErrorState,
} from '@/components/admin/access-control/role-permissions/shared';

interface RolePermissionDetailsErrorProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function RolePermissionDetailsError({
  error,
  reset,
}: RolePermissionDetailsErrorProps) {
  useEffect(() => {
    console.error(
      'Role Permission Details Page Error:',
      error,
    );
  }, [error]);

  return (
    <RolePermissionPageContainer>
      <div className="space-y-4">
        <RolePermissionErrorState
          title="Unable to display role permission details"
          description="An unexpected error occurred while displaying this role permission assignment. Please try again."
        />

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--background-subtle)]"
        >
          Try again
        </button>
      </div>
    </RolePermissionPageContainer>
  );
}
