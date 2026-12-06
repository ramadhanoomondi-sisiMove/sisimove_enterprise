
'use client';

import {
  Button,
  Dialog,
} from '@/components/ui';

import {
  useAdminRolePermissionOperations,
} from '@/features/admin/access-control/role-permissions/hooks';

import {
  RolePermissionOperationFeedback,
} from './RolePermissionOperationFeedback';

export interface RolePermissionRevokeDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly rolePermissionPublicId: string;
  readonly onRevoked?: () => void;
}

export function RolePermissionRevokeDialog({
  open,
  onOpenChange,
  rolePermissionPublicId,
  onRevoked,
}: RolePermissionRevokeDialogProps) {
  const {
    revokeRolePermissionAsync,
    isRevokingRolePermission,
    revokeRolePermissionError,
  } = useAdminRolePermissionOperations();

  const errorMessage =
    revokeRolePermissionError instanceof Error
      ? revokeRolePermissionError.message
      : revokeRolePermissionError
        ? 'The role permission assignment could not be revoked.'
        : null;

  const handleRevoke = async () => {
    if (
      !rolePermissionPublicId.trim() ||
      isRevokingRolePermission
    ) {
      return;
    }

    try {
      await revokeRolePermissionAsync({
        rolePermissionPublicId,
      });

      onOpenChange(false);
      onRevoked?.();
    } catch {
      // Mutation error is displayed in the dialog.
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen && isRevokingRolePermission) {
          return;
        }

        onOpenChange(nextOpen);
      }}
      title="Revoke role permission"
      description="Are you sure you want to revoke this role-permission assignment?"
      closeOnBackdropClick={!isRevokingRolePermission}
      closeOnEscape={!isRevokingRolePermission}
      footer={
        <>
          <Button
            variant="outline"
            disabled={isRevokingRolePermission}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            loading={isRevokingRolePermission}
            onClick={() => {
              void handleRevoke();
            }}
          >
            Revoke assignment
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        <p className="text-sm text-[var(--foreground-secondary)]">
          Assignment public ID:
        </p>

        <p className="break-all rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3 font-mono text-xs text-[var(--foreground)]">
          {rolePermissionPublicId}
        </p>

        <RolePermissionOperationFeedback
          message={errorMessage}
          title="Revocation failed"
        />
      </div>
    </Dialog>
  );
}
