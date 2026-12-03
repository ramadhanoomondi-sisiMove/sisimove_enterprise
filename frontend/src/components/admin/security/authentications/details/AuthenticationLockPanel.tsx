
import type { AdminAuthentication } from '@/features/admin/security/authentications/models';

import { AuthenticationLockStatus } from '../shared/AuthenticationLockStatus';
import { AuthenticationDate } from '../shared/AuthenticationDate';

export interface AuthenticationLockPanelProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

export function AuthenticationLockPanel({
  authentication,
  className,
}: AuthenticationLockPanelProps) {
  return (
    <section
      aria-labelledby="authentication-lock-heading"
      className={[
        'rounded-xl border border-border bg-card p-5',
        className,
      ].filter(Boolean).join(' ')}
    >
      <div className="mb-4">
        <h3
          id="authentication-lock-heading"
          className="text-sm font-semibold text-foreground"
        >
          Account lock information
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          Current lock state and associated timestamps.
        </p>
      </div>

      <dl className="space-y-4">
        <div className="space-y-2">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Lock state
          </dt>

          <dd>
            <AuthenticationLockStatus
              status={authentication.status}
              lockReason={authentication.lockReason}
              lockedUntil={authentication.lockedUntil}
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Locked at
          </dt>

          <dd className="text-sm text-foreground">
            <AuthenticationDate
              value={authentication.lockedAt}
              format="dateTime"
              emptyLabel="No lock timestamp recorded"
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Locked until
          </dt>

          <dd className="text-sm text-foreground">
            <AuthenticationDate
              value={authentication.lockedUntil}
              format="dateTime"
              emptyLabel="No expiration recorded"
            />
          </dd>
        </div>

        <div className="space-y-1">
          <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Lock reason
          </dt>

          <dd className="text-sm text-foreground">
            {authentication.lockReason?.trim() || 'No reason recorded'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
