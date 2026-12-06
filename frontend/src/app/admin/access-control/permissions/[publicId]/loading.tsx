
import {
  PermissionPageContainer,
  PermissionDetailHeader,
} from '@/components/admin/access-control/permissions/layout';

import {
  PermissionLoadingState,
} from '@/components/admin/access-control/permissions/shared';

// =============================================================================
// Loading
// =============================================================================

export default function AdminPermissionDetailsLoading() {
  return (
    <PermissionPageContainer className="py-6">
      <div className="space-y-6">
        <PermissionDetailHeader
          name="Permission Details"
          publicId=""
          isActive={false}
          description="Loading permission information..."
        />

        <PermissionLoadingState rows={5} />
      </div>
    </PermissionPageContainer>
  );
}
