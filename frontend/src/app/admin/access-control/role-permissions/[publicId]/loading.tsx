
import {
  RolePermissionPageContainer,
} from '@/components/admin/access-control/role-permissions/layout';

import {
  RolePermissionLoadingState,
} from '@/components/admin/access-control/role-permissions/shared';

export default function RolePermissionDetailsLoading() {
  return (
    <RolePermissionPageContainer>
      <div className="space-y-2">
        <div className="h-3 w-36 animate-pulse rounded bg-[var(--background-muted)]" />

        <div className="h-7 w-64 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />

        <div className="h-4 w-80 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
      </div>

      <RolePermissionLoadingState />
    </RolePermissionPageContainer>
  );
}
