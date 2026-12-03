
import type { AdminSession } from '@/features/admin/security/sessions/models/admin-session.model';

interface Props {
  readonly session: AdminSession;
}

export function SessionTokenFamilyPanel({ session }: Props) {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Token Family
      </h3>

      <p className="mt-1 text-sm text-[var(--foreground-muted)]">
        Token-family relationships associated with this session.
      </p>

      <dl className="mt-5 space-y-4">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Token Family Public ID
          </dt>
          <dd className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
            {session.tokenFamilyPublicId}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Replaced By Session
          </dt>
          <dd className="mt-1 break-all font-mono text-sm text-[var(--foreground)]">
            {session.replacedBySessionPublicId || 'No replacement recorded'}
          </dd>
        </div>
      </dl>
    </section>
  );
}
