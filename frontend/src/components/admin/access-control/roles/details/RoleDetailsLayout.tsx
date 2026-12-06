import {
  RolePageContainer,
  RoleDetailHeader,
} from '../layout';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  RoleInformationPanel,
} from './RoleInformationPanel';

import {
  RoleDefinitionPanel,
} from './RoleDefinitionPanel';

import {
  RoleLifecyclePanel,
} from './RoleLifecyclePanel';

import {
  RoleAssignmentEligibilityPanel,
} from './RoleAssignmentEligibilityPanel';

import {
  RoleAuditInformation,
} from './RoleAuditInformation';

// =============================================================================
// Types
// =============================================================================

export interface RoleDetailsLayoutProps {
  readonly role: AdminRole;
  readonly actions?: React.ReactNode;
  readonly className?: string;
}

// =============================================================================
// Role Details Layout
// =============================================================================

export function RoleDetailsLayout({
  role,
  actions,
  className,
}: RoleDetailsLayoutProps) {
  return (
    <RolePageContainer className={className ?? 'py-6'}>
      <div className="space-y-6">
        {/* ----------------------------------------------------------------- */}
        {/* Details Header                                                    */}
        {/* ----------------------------------------------------------------- */}

        <RoleDetailHeader
          role={role}
          backHref={ADMIN_ROUTES.ROLES}
          actions={actions}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Role Information                                                  */}
        {/* ----------------------------------------------------------------- */}

        <RoleInformationPanel role={role} />

        {/* ----------------------------------------------------------------- */}
        {/* Definition and Lifecycle                                          */}
        {/* ----------------------------------------------------------------- */}

        <div className="grid min-w-0 gap-5 lg:grid-cols-2">
          <RoleDefinitionPanel role={role} />

          <RoleLifecyclePanel role={role} />
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Assignment Eligibility                                            */}
        {/* ----------------------------------------------------------------- */}

        <RoleAssignmentEligibilityPanel role={role} />

        {/* ----------------------------------------------------------------- */}
        {/* Audit Information                                                 */}
        {/* ----------------------------------------------------------------- */}

        <RoleAuditInformation role={role} />
      </div>
    </RolePageContainer>
  );
}

export default RoleDetailsLayout;