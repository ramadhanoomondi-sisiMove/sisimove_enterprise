
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

import { SessionPublicId } from '../shared/SessionPublicId';

interface Props {
  readonly session: AdminSession;
}

export function SessionIdentityPanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Identity Information
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Identity associated with this authenticated session.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Identity Public ID
          </dt>
          <dd className="mt-1">
            <SessionPublicId publicId={session.identityPublicId} />
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Session Public ID
          </dt>
          <dd className="mt-1">
            <SessionPublicId publicId={session.publicId} />
          </dd>
        </div>
      </dl>
    </section>
  );
}
