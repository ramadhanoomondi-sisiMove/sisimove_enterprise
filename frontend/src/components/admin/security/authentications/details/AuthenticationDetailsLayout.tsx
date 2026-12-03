
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationIdentityPanel } from './AuthenticationIdentityPanel';
import { AuthenticationLifecyclePanel } from './AuthenticationLifecyclePanel';
import { AuthenticationSecurityPanel } from './AuthenticationSecurityPanel';
import { AuthenticationLastLoginPanel } from './AuthenticationLastLoginPanel';
import { AuthenticationAuditInformation } from './AuthenticationAuditInformation';

export interface AuthenticationDetailsLayoutProps {
  readonly authentication: AdminAuthentication;
  readonly getIdentityHref: (identityPublicId: string) => string;
  readonly className?: string;
}

export function AuthenticationDetailsLayout({
  authentication,
  getIdentityHref,
  className,
}: AuthenticationDetailsLayoutProps) {
  const identityHref = getIdentityHref(
    authentication.identityPublicId,
  );

  return (
    <div
      className={[
        'min-w-0 space-y-6',
        className,
      ].filter(Boolean).join(' ')}
    >
      {/* Identity and Lifecycle */}
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <AuthenticationIdentityPanel
          authentication={authentication}
          identityHref={identityHref}
        />

        <AuthenticationLifecyclePanel
          authentication={authentication}
        />
      </div>

      {/* Security Information */}
      <AuthenticationSecurityPanel
        authentication={authentication}
      />

      {/* Login and Audit Information */}
      <div className="grid min-w-0 gap-4 lg:grid-cols-2">
        <AuthenticationLastLoginPanel
          authentication={authentication}
        />

        <AuthenticationAuditInformation
          authentication={authentication}
        />
      </div>
    </div>
  );
}
