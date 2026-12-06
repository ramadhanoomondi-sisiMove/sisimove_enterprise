
'use client';

import { useState } from 'react';

import type {
  AdminRole,
} from '@/features/admin/access-control/roles/models';

import {
  useAdminRoleOperations,
} from '@/features/admin/access-control/roles/hooks';

import {
  RoleOperationConfirmation,
} from './RoleOperationConfirmation';

import {
  RoleOperationFeedback,
} from './RoleOperationFeedback';

// =============================================================================
// Types
// =============================================================================

export interface RoleDeactivateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly role: AdminRole;
  readonly onDeactivated?: () => void;
}

// =============================================================================
// Error Helper
// =============================================================================

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'The role could not be deactivated. Please try again.';
}

// =============================================================================
// Role Deactivate Dialog
// =============================================================================

export function RoleDeactivateDialog({
  open,
  onOpenChange,
  role,
  onDeactivated,
}: RoleDeactivateDialogProps) {
  const {
    deactivateRoleAsync,
    isDeactivatingRole,
  } = useAdminRoleOperations();

  const [errorMessage, setErrorMessage] = useState<string | null>(
    null,
  );

  async function handleConfirm() {
    setErrorMessage(null);

    try {
      await deactivateRoleAsync({
        rolePublicId: role.publicId,
      });

      onOpenChange(false);
      onDeactivated?.();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (isDeactivatingRole) {
      return;
    }

    if (!nextOpen) {
      setErrorMessage(null);
    }

    onOpenChange(nextOpen);
  }

  return (
    <RoleOperationConfirmation
      open={open}
      onOpenChange={handleOpenChange}
      title="Deactivate role"
      description={`Deactivate ${role.name}?`}
      confirmLabel="Deactivate role"
      pendingLabel="Deactivating..."
      isPending={isDeactivatingRole}
      onConfirm={() => {
        void handleConfirm();
      }}
    >
      <div className="space-y-3">
        <p className="text-sm text-[var(--foreground-secondary)]">
          This role will become inactive. Its availability and
          assignment behaviour will follow the backend lifecycle rules.
        </p>

        <RoleOperationFeedback message={errorMessage} />
      </div>
    </RoleOperationConfirmation>
  );
}
