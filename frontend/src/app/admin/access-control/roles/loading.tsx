// -----------------------------------------------------------------------------
// sisiMove Admin — Role Management Loading
// -----------------------------------------------------------------------------

import {
  RolePageContainer,
} from '@/components/admin/access-control/roles/layout';

import {
  RoleLoadingState,
} from '@/components/admin/access-control/roles/shared';

// =============================================================================
// Loading
// =============================================================================

export default function AdminRolesLoading() {
  return (
    <RolePageContainer className="py-6">
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="h-3 w-28 animate-pulse rounded bg-[var(--background-muted)]" />
          <div className="h-8 w-64 animate-pulse rounded bg-[var(--background-muted)]" />
          <div className="h-4 max-w-2xl animate-pulse rounded bg-[var(--background-muted)]" />
        </div>

        <RoleLoadingState rows={3} />

        <RoleLoadingState rows={5} />
      </div>
    </RolePageContainer>
  );
}