
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

import { formatDateTime } from '@/foundation/formatter/dates';

interface Props {
  readonly session: AdminSession;
}

export function SessionAuditInformation({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Audit Information
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Record identifiers and timestamps maintained by the session lifecycle.
      </p>

      <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Session Public ID
          </dt>
          <dd className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
            {session.publicId}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Created At
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(session.createdAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Last Updated At
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(session.updatedAt)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
