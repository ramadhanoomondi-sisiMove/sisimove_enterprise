
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

import { formatDateTime } from '@/foundation';

interface Props {
  readonly session: AdminSession;
}

export function SessionActivityPanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Session Activity
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Latest recorded activity for this session.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Last Activity
          </dt>
          <dd className="mt-1 text-sm font-medium text-[var(--foreground)]">
            {formatDateTime(session.lastActivityAt)}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Last Updated
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {formatDateTime(session.updatedAt)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
