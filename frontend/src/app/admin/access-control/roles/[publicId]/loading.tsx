// -----------------------------------------------------------------------------
// sisiMove Admin — Role Details Loading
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

export default function AdminRoleDetailsLoading() {
  return (
    <RolePageContainer className="py-6">
      <div className="space-y-6">
        {/* ----------------------------------------------------------------- */}
        {/* Header Skeleton                                                   */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-3">
          <div className="h-3 w-28 animate-pulse rounded bg-[var(--background-muted)]" />

          <div className="h-8 w-72 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />

          <div className="h-4 w-96 max-w-full animate-pulse rounded bg-[var(--background-muted)]" />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Details Skeleton                                                  */}
        {/* ----------------------------------------------------------------- */}

        <RoleLoadingState rows={5} />
      </div>
    </RolePageContainer>
  );
}