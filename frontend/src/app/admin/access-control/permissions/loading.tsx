// -----------------------------------------------------------------------------
// sisiMove Admin — Permission Control Center Loading
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the permission directory loading state.
// - Preserve the access-control page layout while data is loading.
// - Reuse the existing permission loading component.
//
// -----------------------------------------------------------------------------

import {
  PermissionPageContainer,
  PermissionControlCenterHeader,
} from '@/components/admin/access-control/permissions/layout';

import {
  PermissionLoadingState,
} from '@/components/admin/access-control/permissions/shared';

// =============================================================================
// Loading
// =============================================================================

export default function AdminPermissionsLoading() {
  return (
    <PermissionPageContainer className="py-6">
      <div className="space-y-6">

        <PermissionControlCenterHeader
          title="Permission Management"
          description="Loading platform permission information..."
        />

        <PermissionLoadingState rows={5} />

      </div>
    </PermissionPageContainer>
  );
}