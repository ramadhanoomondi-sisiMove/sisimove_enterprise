
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationStatusBadge } from '../shared/AuthenticationStatusBadge';
import { AuthenticationDate } from '../shared/AuthenticationDate';

export interface AuthenticationLifecyclePanelProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationLifecyclePanel({
  authentication,
  className,
}: AuthenticationLifecyclePanelProps) {
  return (
    <section
      aria-labelledby="authentication-lifecycle-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h2
          id="authentication-lifecycle-heading"
          className="text-base font-semibold text-foreground"
        >
          Authentication lifecycle
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Current lifecycle state of this authentication record.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Current status
          </dt>

          <dd>
            <AuthenticationStatusBadge
              status={authentication.status}
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Last record update
          </dt>

          <dd className="text-sm text-foreground">
            <AuthenticationDate
              value={authentication.updatedAt}
              format="dateTime"
            />
          </dd>
        </div>
      </dl>
    </section>
  );
}
