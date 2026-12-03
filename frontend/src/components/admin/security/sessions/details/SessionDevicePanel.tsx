
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

interface Props {
  readonly session: AdminSession;
}

export function SessionDevicePanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Device Information
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Device reference and client information recorded for this session.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Device Public ID
          </dt>
          <dd className="mt-1 break-all text-sm text-[var(--foreground)]">
            {session.devicePublicId || 'Not associated with a device'}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            User Agent
          </dt>
          <dd className="mt-1 break-words text-sm text-[var(--foreground)]">
            {session.userAgent || 'Not available'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
