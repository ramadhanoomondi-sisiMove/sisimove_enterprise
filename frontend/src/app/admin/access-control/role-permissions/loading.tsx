
import {
  RolePermissionPageContainer,
} from '@/components/admin/access-control/role-permissions/layout';

import {
  RolePermissionLoadingState,
} from '@/components/admin/access-control/role-permissions/shared';

export default function RolePermissionsLoading() {
  return (
    <RolePermissionPageContainer className="py-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="h-7 w-72 animate-pulse rounded-md bg-[var(--background-muted)]" />
          <div className="h-4 w-full max-w-2xl animate-pulse rounded-md bg-[var(--background-muted)]" />
        </div>

        <RolePermissionLoadingState rows={3} />

        <RolePermissionLoadingState rows={5} />
      </div>
    </RolePermissionPageContainer>
  );
}
