
'use client';

import { Button } from '@/components/ui';

export interface RolePermissionActionsMenuProps {
  readonly onRevoke?: () => void;
  readonly disabled?: boolean;
}

export function RolePermissionActionsMenu({
  onRevoke,
  disabled = false,
}: RolePermissionActionsMenuProps) {
  if (!onRevoke) {
    return null;
  }

  return (
    <Button
      variant="danger"
      size="sm"
      disabled={disabled}
      onClick={onRevoke}
      aria-label="Revoke role permission assignment"
    >
      Revoke
    </Button>
  );
}
