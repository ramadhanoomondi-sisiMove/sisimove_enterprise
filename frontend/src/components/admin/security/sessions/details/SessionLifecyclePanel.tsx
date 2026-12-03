
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

import { SessionStatusBadge } from '../shared/SessionStatusBadge';
import { formatDateTime } from '@/foundation';

interface Props {
  readonly session: AdminSession;
}

export function SessionLifecyclePanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Session Lifecycle
      </h3>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Current Status
          </dt>
          <dd className="mt-2">
            <SessionStatusBadge status={session.status} />
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Authenticated At
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(session.authenticatedAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Session Created
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(session.createdAt)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
