'use client';

import {
  Button,
} from '@/components/ui';

import {
  PermissionSectionHeader,
} from '../layout';

export interface PermissionDirectoryHeaderProps {
  readonly totalItems: number;
  readonly isRefreshing?: boolean;
  readonly onRefresh: () => void;
  readonly onCreatePermission?: () => void;
}

export function PermissionDirectoryHeader({
  totalItems,
  isRefreshing = false,
  onRefresh,
  onCreatePermission,
}: PermissionDirectoryHeaderProps) {
  return (
    <PermissionSectionHeader
      title="Permission directory"
      description={`${totalItems.toLocaleString('en-KE')} permission records available.`}
      actions={
        <>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? 'Refreshing...' : 'Refresh'}
          </Button>

          {onCreatePermission ? (
            <Button
              type="button"
              size="sm"
              onClick={onCreatePermission}
            >
              Create permission
            </Button>
          ) : null}
        </>
      }
    />
  );
}