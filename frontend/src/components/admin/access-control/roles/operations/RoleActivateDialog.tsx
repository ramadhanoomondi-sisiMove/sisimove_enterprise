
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

export interface RoleActivateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly role: AdminRole;
  readonly onActivated?: () => void;
}

// =============================================================================
// Error Helper
// =============================================================================

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : 'The role could not be activated. Please try again.';
}

// =============================================================================
// Role Activate Dialog
// =============================================================================

export function RoleActivateDialog({
  open,
  onOpenChange,
  role,
  onActivated,
}: RoleActivateDialogProps) {
  const {
    activateRoleAsync,
    isActivatingRole,
  } = useAdminRoleOperations();

  const [errorMessage, setErrorMessage] = useState<string | null>(
    null,
  );

  async function handleConfirm() {
    setErrorMessage(null);

    try {
      await activateRoleAsync({
        rolePublicId: role.publicId,
      });

      onOpenChange(false);
      onActivated?.();
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }
  }

  function handleOpenChange(nextOpen: boolean) {
    if (isActivatingRole) {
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
      title="Activate role"
      description={`Activate ${role.name}?`}
      confirmLabel="Activate role"
      pendingLabel="Activating..."
      isPending={isActivatingRole}
      onConfirm={() => {
        void handleConfirm();
      }}
    >
      <div className="space-y-3">
        <p className="text-sm text-[var(--foreground-secondary)]">
          This role will become active. Its lifecycle rules and
          assignment eligibility remain enforced by the backend.
        </p>

        <RoleOperationFeedback message={errorMessage} />
      </div>
    </RoleOperationConfirmation>
  );
}
