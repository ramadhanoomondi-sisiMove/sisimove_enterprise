
import {
  RolePermissionPageContainer,
  RolePermissionDetailHeader,
} from '../layout';

import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  RolePermissionInformationPanel,
} from './RolePermissionInformationPanel';

import {
  RolePermissionRolePanel,
} from './RolePermissionRolePanel';

import {
  RolePermissionPermissionPanel,
} from './RolePermissionPermissionPanel';

import {
  RolePermissionAuditInformation,
} from './RolePermissionAuditInformation';

// =============================================================================
// Types
// =============================================================================

export interface RolePermissionDetailsLayoutProps {
  readonly rolePermission: AdminRolePermission;
  readonly actions?: React.ReactNode;
  readonly className?: string;
}

// =============================================================================
// Role Permission Details Layout
// =============================================================================

export function RolePermissionDetailsLayout({
  rolePermission,
  actions,
  className,
}: RolePermissionDetailsLayoutProps) {
  return (
    <RolePermissionPageContainer className={className ?? 'py-6'}>
      <div className="space-y-6">
        {/* ----------------------------------------------------------------- */}
        {/* Details Header                                                    */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionDetailHeader
          title="Role Permission Assignment"
          description="Review the role-to-permission assignment and its audit information."
          backHref={ADMIN_ROUTES.ROLE_PERMISSIONS}
          backLabel="Back to role permissions"
          actions={actions}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Assignment Information                                            */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionInformationPanel
          rolePermission={rolePermission}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Role and Permission References                                    */}
        {/* ----------------------------------------------------------------- */}

        <div className="grid min-w-0 gap-5 lg:grid-cols-2">
          <RolePermissionRolePanel
            rolePermission={rolePermission}
          />

          <RolePermissionPermissionPanel
            rolePermission={rolePermission}
          />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Audit Information                                                 */}
        {/* ----------------------------------------------------------------- */}

        <RolePermissionAuditInformation
          rolePermission={rolePermission}
        />
      </div>
    </RolePermissionPageContainer>
  );
}

export default RolePermissionDetailsLayout;
