'use client';

import { useState } from 'react';

import {
  useAdminPermissionOperations,
} from '@/features/admin/access-control/permissions/hooks';

import {
  PermissionOperationConfirmation,
} from './PermissionOperationConfirmation';

import {
  PermissionOperationFeedback,
} from './PermissionOperationFeedback';

export interface PermissionActivateDialogProps {
  open: boolean;
  permissionPublicId: string;
  permissionName: string;
  onClose: () => void;
  onActivated?: () => void;
  causationId?: string;
}

export function PermissionActivateDialog({
  open,
  permissionPublicId,
  permissionName,
  onClose,
  onActivated,
  causationId,
}: PermissionActivateDialogProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    activatePermissionAsync,
    isActivatingPermission,
  } = useAdminPermissionOperations();

  if (!open) {
    return null;
  }

  async function handleActivate() {
    setError(null);
    setSuccess(null);

    try {
      await activatePermissionAsync({
        permissionPublicId,
        payload: {
          correlationId: crypto.randomUUID(),
          ...(causationId ? { causationId } : {}),
        },
      });

      setSuccess('Permission activated successfully.');
      onActivated?.();
    } catch (operationError) {
      setError(
        operationError instanceof Error
          ? operationError.message
          : 'Unable to activate permission. Please try again.',
      );
    }
  }

  return (
    <PermissionOperationConfirmation
      title="Activate permission"
      description={`Are you sure you want to activate "${permissionName}"?`}
      confirmLabel="Activate permission"
      isPending={isActivatingPermission}
      onConfirm={() => {
        void handleActivate();
      }}
      onCancel={onClose}
    >
      <PermissionOperationFeedback
        message={error}
        variant="error"
      />

      <PermissionOperationFeedback
        message={success}
        variant="success"
      />

      <p className="break-all rounded-[var(--radius-md)] bg-[var(--background-subtle)] p-3 font-mono text-xs text-[var(--foreground-muted)]">
        {permissionPublicId}
      </p>
    </PermissionOperationConfirmation>
  );
}