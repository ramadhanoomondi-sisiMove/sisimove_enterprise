
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationCredentialPanel } from './AuthenticationCredentialPanel';
import { AuthenticationFailurePanel } from './AuthenticationFailurePanel';
import { AuthenticationLockPanel } from './AuthenticationLockPanel';

export interface AuthenticationSecurityPanelProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationSecurityPanel({
  authentication,
  className,
}: AuthenticationSecurityPanelProps) {
  return (
    <section
      aria-labelledby="authentication-security-heading"
      className={[
        'space-y-4',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div>
        <h2
          id="authentication-security-heading"
          className="text-base font-semibold text-foreground"
        >
          Security information
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Password lifecycle, failed authentication attempts and lock state.
        </p>
      </div>

      <div className="grid min-w-0 gap-4 xl:grid-cols-3">
        <AuthenticationCredentialPanel
          authentication={authentication}
        />

        <AuthenticationFailurePanel
          authentication={authentication}
        />

        <AuthenticationLockPanel
          authentication={authentication}
        />
      </div>
    </section>
  );
}
