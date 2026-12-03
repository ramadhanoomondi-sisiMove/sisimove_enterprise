
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

interface Props {
  readonly session: AdminSession;
}

export function SessionContextPanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Session Context
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Network and geographical context recorded during session activity.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            IP Address
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {session.ipAddress || 'Not available'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            City
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {session.city || 'Not available'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Country Code
          </dt>
          <dd className="mt-1 text-sm text-[var(--foreground)]">
            {session.countryCode || 'Not available'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
