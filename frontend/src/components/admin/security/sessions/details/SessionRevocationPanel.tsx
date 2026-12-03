
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

import { formatDateTime } from '@/foundation';
import { SessionRevocationReason } from '../shared/SessionRevocationReason';

interface Props {
  readonly session: AdminSession;
}

export function SessionRevocationPanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Revocation Information
      </h3>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Revoked At
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {session.revokedAt
              ? formatDateTime(session.revokedAt)
              : 'Not revoked'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Revocation Reason
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {session.revokedReason ? (
              <SessionRevocationReason reason={session.revokedReason} />
            ) : (
              'No revocation reason recorded'
            )}
          </dd>
        </div>
      </dl>
    </section>
  );
}
