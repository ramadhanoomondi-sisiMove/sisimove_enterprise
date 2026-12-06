
import type {
  AdminIdentityRole,
} from '@/features/admin/access-control/identities/models/admin-identity-role.model';

import { IdentityRoleBadge } from './IdentityRoleBadge';

interface IdentityRoleSummaryProps {
  readonly roles: readonly AdminIdentityRole[];
  readonly showRevoked?: boolean;
  readonly limit?: number;
}

export function IdentityRoleSummary({
  roles,
  showRevoked = false,
  limit,
}: IdentityRoleSummaryProps) {
  const visibleRoles = roles.filter(
    (role) => showRevoked || !role.revokedAt,
  );

  const displayedRoles = limit
    ? visibleRoles.slice(0, limit)
    : visibleRoles;

  const remainingCount =
    visibleRoles.length - displayedRoles.length;

  if (visibleRoles.length === 0) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        No role assignments
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {displayedRoles.map((role) => (
        <IdentityRoleBadge
          key={role.publicId}
          rolePublicId={role.rolePublicId}
          revoked={Boolean(role.revokedAt)}
        />
      ))}

      {remainingCount > 0 && (
        <span className="text-xs text-[var(--foreground-muted)]">
          +{remainingCount} more
        </span>
      )}
    </div>
  );
}
