
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationDate } from '../shared/AuthenticationDate';

export interface AuthenticationAuditInformationProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationAuditInformation({
  authentication,
  className,
}: AuthenticationAuditInformationProps) {
  return (
    <section
      aria-labelledby="authentication-audit-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h2
          id="authentication-audit-heading"
          className="text-base font-semibold text-foreground"
        >
          Audit information
        </h2>

        <p className="mt-1 text-sm text-muted-foreground">
          Record creation and most recent update timestamps.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Created at
          </dt>

          <dd className="text-sm text-foreground">
            <AuthenticationDate
              value={authentication.createdAt}
              format="dateTime"
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Last updated at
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
