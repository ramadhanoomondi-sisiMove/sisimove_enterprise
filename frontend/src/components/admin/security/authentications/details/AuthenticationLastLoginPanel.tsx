
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationDate } from '../shared/AuthenticationDate';

export interface AuthenticationLastLoginPanelProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationLastLoginPanel({
  authentication,
  className,
}: AuthenticationLastLoginPanelProps) {
  return (
    <section
      aria-labelledby="authentication-last-login-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h2
          id="authentication-last-login-heading"
          className="text-base font-semibold text-foreground"
        >
          Last successful authentication
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Most recent successful authentication recorded by the backend.
        </p>
      </div>

      <div className="rounded-lg bg-muted/40 p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Last authenticated at
        </p>

        <p className="mt-2 text-sm font-semibold text-foreground">
          <AuthenticationDate
            value={authentication.lastAuthenticatedAt}
            format="dateTime"
            emptyLabel="No successful authentication recorded"
          />
        </p>
      </div>
    </section>
  );
}
