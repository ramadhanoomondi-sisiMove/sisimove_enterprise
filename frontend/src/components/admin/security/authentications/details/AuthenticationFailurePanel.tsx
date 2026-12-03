
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationFailureCount } from '../shared/AuthenticationFailureCount';
import { AuthenticationDate } from '../shared/AuthenticationDate';

export interface AuthenticationFailurePanelProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationFailurePanel({
  authentication,
  className,
}: AuthenticationFailurePanelProps) {
  return (
    <section
      aria-labelledby="authentication-failure-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h3
          id="authentication-failure-heading"
          className="text-sm font-semibold text-foreground"
        >
          Authentication failures
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Currently recorded failed authentication attempts.
        </p>
      </div>

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-sm text-muted-foreground">
            Recorded failures
          </dt>

          <dd>
            <AuthenticationFailureCount
              count={authentication.failedAuthenticationCount}
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Most recent failure
          </dt>

          <dd className="text-sm text-foreground">
            <AuthenticationDate
              value={authentication.lastFailedAuthenticationAt}
              format="dateTime"
              emptyLabel="No failed attempt recorded"
            />
          </dd>
        </div>
      </dl>

      <p className="mt-4 rounded-md bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
        A non-zero failure count does not independently indicate that
        this authentication is locked.
      </p>
    </section>
  );
}
