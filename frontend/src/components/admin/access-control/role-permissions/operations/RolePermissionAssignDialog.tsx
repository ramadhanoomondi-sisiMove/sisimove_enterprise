
'use client';

import { useState } from 'react';

import {
  Button,
  Dialog,
  Input,
} from '@/components/ui';

import {
  useAdminRolePermissionOperations,
} from '@/features/admin/access-control/role-permissions/hooks';

import {
  RolePermissionOperationFeedback,
} from './RolePermissionOperationFeedback';

// =============================================================================
// Types
// =============================================================================

export interface RolePermissionAssignDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAssigned?: () => void;
}

// =============================================================================
// Role Permission Assign Dialog
// =============================================================================

export function RolePermissionAssignDialog({
  open,
  onOpenChange,
  onAssigned,
}: RolePermissionAssignDialogProps) {
  // ---------------------------------------------------------------------------
  // Form State
  // ---------------------------------------------------------------------------

  const [roleId, setRoleId] = useState('');
  const [permissionId, setPermissionId] = useState('');

  // ---------------------------------------------------------------------------
  // Operations
  // ---------------------------------------------------------------------------

  const {
    assignRolePermissionAsync,
    isAssigningRolePermission,
    assignRolePermissionError,
  } = useAdminRolePermissionOperations();

  // ---------------------------------------------------------------------------
  // Error
  // ---------------------------------------------------------------------------

  const errorMessage =
    assignRolePermissionError instanceof Error
      ? assignRolePermissionError.message
      : assignRolePermissionError
        ? 'The role permission assignment could not be completed.'
        : null;

  // ---------------------------------------------------------------------------
  // Validation
  // ---------------------------------------------------------------------------

  const canSubmit =
    roleId.trim().length > 0 &&
    permissionId.trim().length > 0;

  // ---------------------------------------------------------------------------
  // Assign
  // ---------------------------------------------------------------------------

  const handleAssign = async () => {
    if (!canSubmit || isAssigningRolePermission) {
      return;
    }

    try {
      await assignRolePermissionAsync({
        payload: {
          roleId: roleId.trim(),
          permissionId: permissionId.trim(),
        },
      });

      setRoleId('');
      setPermissionId('');

      onOpenChange(false);
      onAssigned?.();
    } catch {
      // Mutation error is displayed in the dialog.
    }
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && isAssigningRolePermission) {
          return;
        }

        onOpenChange(nextOpen);
      }}
      title="Assign permission to role"
      description="Create a role-permission assignment using the public IDs of the role and permission."
      closeOnBackdropClick={!isAssigningRolePermission}
      closeOnEscape={!isAssigningRolePermission}
      footer={
        <>
          <Button
            variant="outline"
            disabled={isAssigningRolePermission}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            loading={isAssigningRolePermission}
            disabled={!canSubmit}
            onClick={() => {
              void handleAssign();
            }}
          >
            Assign permission
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="role-permission-role-id"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Role public ID
          </label>

          <Input
            id="role-permission-role-id"
            value={roleId}
            onChange={(event) => setRoleId(event.target.value)}
            placeholder="Enter role public ID"
            disabled={isAssigningRolePermission}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="role-permission-permission-id"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Permission public ID
          </label>

          <Input
            id="role-permission-permission-id"
            value={permissionId}
            onChange={(event) => setPermissionId(event.target.value)}
            placeholder="Enter permission public ID"
            disabled={isAssigningRolePermission}
          />
        </div>

        <RolePermissionOperationFeedback
          message={errorMessage}
          title="Assignment failed"
        />
      </div>
    </Dialog>
  );
}

export default RolePermissionAssignDialog;
