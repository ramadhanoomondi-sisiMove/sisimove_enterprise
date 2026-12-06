
import { RolePermissionRoleReference } from '../shared/RolePermissionRoleReference';

export interface RolePermissionRoleSummaryProps {
  rolePublicIds: string[];
}

export function RolePermissionRoleSummary({
  rolePublicIds,
}: RolePermissionRoleSummaryProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Roles represented
      </h3>

      {rolePublicIds.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {rolePublicIds.map((rolePublicId) => (
            <RolePermissionRoleReference
              key={rolePublicId}
              rolePublicId={rolePublicId}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-[var(--foreground-muted)]">
          No role assignments available.
        </p>
      )}
    </section>
  );
}
