
import { Button } from '@/components/ui';

import { RoleSectionHeader } from '../layout';

export interface RoleDirectoryHeaderProps {
  readonly totalCount: number;
  readonly onCreateRole?: () => void;
  readonly className?: string;
}

export function RoleDirectoryHeader({
  totalCount,
  onCreateRole,
  className,
}: RoleDirectoryHeaderProps) {
  return (
    <div className={className ?? 'space-y-4'}>
      <RoleSectionHeader
        title="Role directory"
        description="Browse role definitions, review their lifecycle and manage supported role operations."
        actions={
          onCreateRole ? (
            <Button
              type="button"
              onClick={onCreateRole}
            >
              Create role
            </Button>
          ) : undefined
        }
      />

      <p className="text-sm text-[var(--foreground-muted)]">
        {new Intl.NumberFormat('en-KE').format(totalCount)} roles returned
      </p>
    </div>
  );
}
