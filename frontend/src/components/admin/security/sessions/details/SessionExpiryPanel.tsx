
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

import { formatDateTime } from '@/foundation';
import { SessionExpiryStatus } from '../shared/SessionExpiryStatus';

interface Props {
  readonly session: AdminSession;
}

export function SessionExpiryPanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Session Expiry
      </h3>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Expires At
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(session.expiresAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Expiry Status
          </dt>
          <dd className="mt-2">
            <SessionExpiryStatus expiresAt={session.expiresAt} />
          </dd>
        </div>
      </dl>
    </section>
  );
}
