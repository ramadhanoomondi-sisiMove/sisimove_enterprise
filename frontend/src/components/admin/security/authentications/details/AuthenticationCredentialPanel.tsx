
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationPasswordVersion } from '../shared/AuthenticationPasswordVersion';
import { AuthenticationDate } from '../shared/AuthenticationDate';

export interface AuthenticationCredentialPanelProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationCredentialPanel({
  authentication,
  className,
}: AuthenticationCredentialPanelProps) {
  return (
    <section
      aria-labelledby="authentication-credential-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h3
          id="authentication-credential-heading"
          className="text-sm font-semibold text-foreground"
        >
          Password credential
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Password version and change requirements.
        </p>
      </div>

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-sm text-muted-foreground">
            Password version
          </dt>

          <dd>
            <AuthenticationPasswordVersion
              version={authentication.passwordVersion}
            />
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3">
          <dt className="text-sm text-muted-foreground">
            Password change required
          </dt>

          <dd>
            {authentication.passwordMustChange ? (
              <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-800">
                Required
              </span>
            ) : (
              <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-800">
                Not required
              </span>
            )}
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Last password change
          </dt>

          <dd className="text-sm text-foreground">
            <AuthenticationDate
              value={authentication.passwordChangedAt}
              format="dateTime"
              emptyLabel="No password change recorded"
            />
          </dd>
        </div>
      </dl>
    </section>
  );
}
