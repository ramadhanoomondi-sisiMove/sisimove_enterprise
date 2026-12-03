
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationPublicId } from '../shared/AuthenticationPublicId';
import { AuthenticationIdentityLink } from '../shared/AuthenticationIdentityLink';

export interface AuthenticationIdentityPanelProps {
  readonly authentication: AdminAuthentication;
  readonly identityHref: string;
  readonly className?: string;
}

export function AuthenticationIdentityPanel({
  authentication,
  identityHref,
  className,
}: AuthenticationIdentityPanelProps) {
  return (
    <section
      aria-labelledby="authentication-identity-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h2
          id="authentication-identity-heading"
          className="text-base font-semibold text-foreground"
        >
          Identity relationship
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Public identifiers connecting this authentication to its identity.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Authentication ID
          </dt>

          <dd>
            <AuthenticationPublicId
              publicId={authentication.publicId}
            />
          </dd>
        </div>

        <div className="min-w-0 space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Associated identity
          </dt>

          <dd>
            <AuthenticationIdentityLink
              identityPublicId={authentication.identityPublicId}
              href={identityHref}
            />
          </dd>
        </div>
      </dl>
    </section>
  );
}
