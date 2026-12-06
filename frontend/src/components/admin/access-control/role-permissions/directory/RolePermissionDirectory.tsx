
'use client';

import { useMemo, useState } from 'react';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminRolePermission,
} from '@/features/admin/access-control/role-permissions/models';

import {
  useAdminRolePermissions,
} from '@/features/admin/access-control/role-permissions/hooks';

import {
  Button,
  EmptyState,
  ErrorState,
  Spinner,
} from '@/components/ui';

import {
  RolePermissionSectionHeader,
} from '../layout';

import {
  RolePermissionDirectoryHeader,
} from './RolePermissionDirectoryHeader';

import {
  RolePermissionSearch,
} from './RolePermissionSearch';

import {
  RolePermissionTable,
} from './RolePermissionTable';

import {
  RolePermissionRevokeDialog,
} from '../operations';

// =============================================================================
// Types
// =============================================================================

export interface RolePermissionDirectoryProps {
  readonly className?: string;
  readonly onAssignRolePermission?: () => void;
}

// =============================================================================
// Search
// =============================================================================

function matchesSearch(
  rolePermission: AdminRolePermission,
  search: string,
): boolean {
  if (!search) {
    return true;
  }

  const normalizedSearch = search.toLowerCase();

  return [
    rolePermission.publicId,
    rolePermission.rolePublicId,
    rolePermission.permissionPublicId,
  ].some((value) =>
    value.toLowerCase().includes(normalizedSearch),
  );
}

// =============================================================================
// Directory
// =============================================================================

export function RolePermissionDirectory({
  className,
  onAssignRolePermission,
}: RolePermissionDirectoryProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState('');
  const [selectedRolePermission, setSelectedRolePermission] =
    useState<AdminRolePermission | null>(null);
  const [isRevokeDialogOpen, setIsRevokeDialogOpen] =
    useState(false);

  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    rolePermissions,
    query,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useAdminRolePermissions();

  // ---------------------------------------------------------------------------
  // Client-side Search
  // ---------------------------------------------------------------------------

  const filteredRolePermissions = useMemo(() => {
    return rolePermissions.filter((rolePermission) =>
      matchesSearch(rolePermission, search.trim()),
    );
  }, [rolePermissions, search]);

  // ---------------------------------------------------------------------------
  // Revoke
  // ---------------------------------------------------------------------------

  const handleRevoke = (rolePermission: AdminRolePermission) => {
    setSelectedRolePermission(rolePermission);
    setIsRevokeDialogOpen(true);
  };

  const handleRevokeDialogChange = (open: boolean) => {
    setIsRevokeDialogOpen(open);

    if (!open) {
      setSelectedRolePermission(null);
    }
  };

  // ---------------------------------------------------------------------------
  // Initial Loading
  // ---------------------------------------------------------------------------

  if (isLoading && query.data === undefined) {
    return (
      <div
        className="flex min-h-48 items-center justify-center"
        role="status"
      >
        <Spinner
          size="lg"
          label="Loading role permission assignments"
        />
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Initial Error
  // ---------------------------------------------------------------------------

  if (isError && query.data === undefined) {
    return (
      <ErrorState
        title="Unable to load role permission assignments"
        description="We could not retrieve role-permission records. Please try again."
        retryAction={{
          label: 'Try again',
          onClick: () => {
            void refetch();
          },
        }}
      />
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <>
      <section
        aria-label="Role permission directory"
        aria-busy={isFetching}
        className={cn(
          'flex min-w-0 flex-col gap-5',
          className,
        )}
      >
        <RolePermissionSectionHeader
          title="Role permission directory"
          description="Browse and inspect role-to-permission assignments."
          actions={
            <div className="flex items-center gap-3">
              {isFetching && (
                <span className="text-xs text-[var(--foreground-muted)]">
                  Updating...
                </span>
              )}

              {onAssignRolePermission && (
                <Button
                  size="sm"
                  onClick={onAssignRolePermission}
                >
                  Assign permission
                </Button>
              )}
            </div>
          }
        />

        <RolePermissionDirectoryHeader
          total={rolePermissions.length}
          visible={filteredRolePermissions.length}
        />

        <RolePermissionSearch
          value={search}
          onChange={setSearch}
          className="w-full"
        />

        {filteredRolePermissions.length > 0 ? (
          <RolePermissionTable
            rolePermissions={filteredRolePermissions}
            onRevokeRolePermission={handleRevoke}
          />
        ) : (
          <EmptyState
            title={
              rolePermissions.length === 0
                ? 'No role permission assignments'
                : 'No matching assignments'
            }
            description={
              rolePermissions.length === 0
                ? 'Role permission assignments will appear here once permissions are assigned to roles.'
                : 'Try changing your search text to find an assignment.'
            }
          />
        )}
      </section>

      <RolePermissionRevokeDialog
        open={isRevokeDialogOpen}
        onOpenChange={handleRevokeDialogChange}
        rolePermissionPublicId={
          selectedRolePermission?.publicId ?? ''
        }
      />
    </>
  );
}

export default RolePermissionDirectory;
