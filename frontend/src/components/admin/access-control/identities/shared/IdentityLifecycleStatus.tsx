
import { IdentityStatusBadge } from './IdentityStatusBadge';

import type {
  AdminIdentity,
} from '@/features/admin/access-control/identities/models/admin-identity.model';

interface IdentityLifecycleStatusProps {
  readonly identity: Pick<
    AdminIdentity,
    | 'status'
    | 'activatedAt'
    | 'suspendedAt'
    | 'closedAt'
  >;
  readonly showTimestamp?: boolean;
}

export function IdentityLifecycleStatus({
  identity,
  showTimestamp = false,
}: IdentityLifecycleStatusProps) {
  const lifecycleTimestamp = {
    PENDING: undefined,
    ACTIVE: identity.activatedAt,
    SUSPENDED: identity.suspendedAt,
    CLOSED: identity.closedAt,
  }[identity.status];

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <IdentityStatusBadge status={identity.status} />

      {showTimestamp && lifecycleTimestamp && (
        <span className="text-xs text-[var(--foreground-muted)]">
          <IdentityLifecycleTimestamp value={lifecycleTimestamp} />
        </span>
      )}
    </div>
  );
}

function IdentityLifecycleTimestamp({
  value,
}: {
  readonly value: string;
}) {
  return (
    <time dateTime={value}>
      {new Intl.DateTimeFormat('en-KE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(value))}
    </time>
  );
}
