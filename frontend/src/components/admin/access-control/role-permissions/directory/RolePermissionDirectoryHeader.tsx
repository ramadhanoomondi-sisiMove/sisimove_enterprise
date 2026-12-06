
import { formatNumber } from '@/foundation';

export interface RolePermissionDirectoryHeaderProps {
  readonly total: number;
  readonly visible: number;
}

export function RolePermissionDirectoryHeader({
  total,
  visible,
}: RolePermissionDirectoryHeaderProps) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-base font-semibold text-[var(--foreground)]">
          Role permission assignments
        </h3>

        <p className="text-sm text-[var(--foreground-secondary)]">
          Browse the relationships between roles and permissions.
        </p>
      </div>

      <p className="text-sm text-[var(--foreground-muted)]">
        Showing{' '}
        <span className="font-medium text-[var(--foreground)]">
          {formatNumber(visible)}
        </span>
        {' '}of{' '}
        <span className="font-medium text-[var(--foreground)]">
          {formatNumber(total)}
        </span>
        {' '}assignments
      </p>
    </div>
  );
}
