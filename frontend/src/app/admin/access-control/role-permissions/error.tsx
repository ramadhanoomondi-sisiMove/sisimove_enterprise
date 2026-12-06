
'use client';

import {
  RolePermissionPageContainer,
} from '@/components/admin/access-control/role-permissions/layout';

import {
  ErrorState,
} from '@/components/ui';

export interface RolePermissionsErrorProps {
  readonly error: Error & {
    digest?: string;
  };
  readonly reset: () => void;
}

export default function RolePermissionsError({
  reset,
}: RolePermissionsErrorProps) {
  return (
    <RolePermissionPageContainer className="py-6">
      <ErrorState
        title="Unable to load role permission management"
        description="An unexpected error occurred while loading the role permission management page. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: reset,
        }}
      />
    </RolePermissionPageContainer>
  );
}
