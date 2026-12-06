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

export interface PermissionDeactivateDialogProps {
  open: boolean;
  permissionPublicId: string;
  permissionName: string;
  onClose: () => void;
  onDeactivated?: () => void;
  causationId?: string;
}

export function PermissionDeactivateDialog({
  open,
  permissionPublicId,
  permissionName,
  onClose,
  onDeactivated,
  causationId,
}: PermissionDeactivateDialogProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const {
    deactivatePermissionAsync,
    isDeactivatingPermission,
  } = useAdminPermissionOperations();

  if (!open) {
    return null;
  }

  async function handleDeactivate() {
    setError(null);
    setSuccess(null);

    try {
      await deactivatePermissionAsync({
        permissionPublicId,
        payload: {
          correlationId: crypto.randomUUID(),
          ...(causationId ? { causationId } : {}),
        },
      });

      setSuccess('Permission deactivated successfully.');
      onDeactivated?.();
    } catch (operationError) {
      setError(
        operationError instanceof Error
          ? operationError.message
          : 'Unable to deactivate permission. Please try again.',
      );
    }
  }

  return (
    <PermissionOperationConfirmation
      title="Deactivate permission"
      description={`Are you sure you want to deactivate "${permissionName}"? This may affect operations that rely on this permission.`}
      confirmLabel="Deactivate permission"
      confirmVariant="danger"
      isPending={isDeactivatingPermission}
      onConfirm={() => {
        void handleDeactivate();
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