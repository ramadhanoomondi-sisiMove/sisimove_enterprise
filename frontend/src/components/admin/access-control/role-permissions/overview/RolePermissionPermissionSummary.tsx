
import { RolePermissionPermissionReference } from '../shared/RolePermissionPermissionReference';

export interface RolePermissionPermissionSummaryProps {
  permissionPublicIds: string[];
}

export function RolePermissionPermissionSummary({
  permissionPublicIds,
}: RolePermissionPermissionSummaryProps) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold text-[var(--foreground)]">
        Permissions represented
      </h3>

      {permissionPublicIds.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {permissionPublicIds.map((permissionPublicId) => (
            <RolePermissionPermissionReference
              key={permissionPublicId}
              permissionPublicId={permissionPublicId}
            />
          ))}
        </div>
      ) : (
        <p className="text-sm text-[var(--foreground-muted)]">
          No permission assignments available.
        </p>
      )}
    </section>
  );
}
