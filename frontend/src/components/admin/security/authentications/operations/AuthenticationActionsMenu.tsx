
'use client';

import { useState } from 'react';

import type {
  AdminAuthentication,
} from '@/features/admin/security/authentications/models';

import type {
  AdminAuthenticationOperation,
  AdminAuthenticationOperationFeedback,
  AdminDisableAuthenticationRequest,
  AdminLockAuthenticationRequest,
} from '@/features/admin/security/authentications/models/admin-authentication-operations.model';

import { useAdminAuthenticationOperations } from '@/features/admin/security/authentications/hooks/useAdminAuthenticationOperations';

import { AuthenticationLockDialog } from './AuthenticationLockDialog';
import { AuthenticationUnlockDialog } from './AuthenticationUnlockDialog';
import { AuthenticationDisableDialog } from './AuthenticationDisableDialog';
import { AuthenticationOperationFeedback } from './AuthenticationOperationFeedback';

type AuthenticationDialogType =
  | 'lock'
  | 'unlock'
  | 'disable'
  | null;

export interface AuthenticationActionsMenuProps {
  readonly authentication: AdminAuthentication;
  readonly className?: string;
}

function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return 'The operation could not be completed. Please try again.';
}

export function AuthenticationActionsMenu({
  authentication,
  className,
}: AuthenticationActionsMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDialog, setActiveDialog] =
    useState<AuthenticationDialogType>(null);

  const [feedback, setFeedback] =
    useState<AdminAuthenticationOperationFeedback | null>(null);

  const {
    lockAuthenticationAsync,
    isLockingAuthentication,

    unlockAuthenticationAsync,
    isUnlockingAuthentication,

    disableAuthenticationAsync,
    isDisablingAuthentication,
  } = useAdminAuthenticationOperations();

  const isPending =
    isLockingAuthentication ||
    isUnlockingAuthentication ||
    isDisablingAuthentication;

  const closeDialog = () => {
    if (isPending) {
      return;
    }

    setActiveDialog(null);
  };

  const executeOperation = async (
    operation: AdminAuthenticationOperation,
    action: () => Promise<unknown>,
    successMessage: string,
  ): Promise<void> => {
    setFeedback(null);

    try {
      await action();

      setFeedback({
        operation,
        state: 'success',
        message: successMessage,
      });

      setActiveDialog(null);
      setMenuOpen(false);
    } catch (error) {
      setFeedback({
        operation,
        state: 'error',
        message: getErrorMessage(error),
      });
    }
  };

  const handleLock = async (
    payload: AdminLockAuthenticationRequest,
  ) => {
    await executeOperation(
      'lock',
      () =>
        lockAuthenticationAsync({
          publicId: authentication.publicId,
          payload,
        }),
      'The authentication was locked successfully.',
    );
  };

  const handleUnlock = async () => {
    await executeOperation(
      'unlock',
      () =>
        unlockAuthenticationAsync({
          publicId: authentication.publicId,
        }),
      'The authentication was unlocked successfully.',
    );
  };

  const handleDisable = async (
    payload: AdminDisableAuthenticationRequest,
  ) => {
    await executeOperation(
      'disable',
      () =>
        disableAuthenticationAsync({
          publicId: authentication.publicId,
          payload,
        }),
      'The authentication was disabled successfully.',
    );
  };

  const canLock = authentication.status === 'ACTIVE';
  const canUnlock = authentication.status === 'LOCKED';
  const canDisable = authentication.status !== 'DISABLED';

  const hasAvailableActions =
    canLock || canUnlock || canDisable;

  return (
    <div className={className}>
      <div className="relative inline-block">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          disabled={!hasAvailableActions || isPending}
          onClick={() => setMenuOpen((current) => !current)}
          className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          Actions
          <span aria-hidden="true">▾</span>
        </button>

        {menuOpen && hasAvailableActions && (
          <div
            role="menu"
            aria-label="Authentication actions"
            className="absolute right-0 z-30 mt-2 w-52 rounded-lg border border-border bg-popover p-1 shadow-lg"
          >
            {canLock && (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setFeedback(null);
                  setActiveDialog('lock');
                }}
                className="block w-full rounded-md px-3 py-2 text-left text-sm text-foreground transition hover:bg-muted"
              >
                Lock authentication
              </button>
            )}

            {canUnlock && (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setFeedback(null);
                  setActiveDialog('unlock');
                }}
                className="block w-full rounded-md px-3 py-2 text-left text-sm text-foreground transition hover:bg-muted"
              >
                Unlock authentication
              </button>
            )}

            {canDisable && (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  setFeedback(null);
                  setActiveDialog('disable');
                }}
                className="block w-full rounded-md px-3 py-2 text-left text-sm text-destructive transition hover:bg-destructive/5"
              >
                Disable authentication
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-3">
        <AuthenticationOperationFeedback
          feedback={feedback}
          onDismiss={() => setFeedback(null)}
        />
      </div>

      <AuthenticationLockDialog
        open={activeDialog === 'lock'}
        authentication={authentication}
        isPending={isLockingAuthentication}
        onClose={closeDialog}
        onConfirm={handleLock}
      />

      <AuthenticationUnlockDialog
        open={activeDialog === 'unlock'}
        authentication={authentication}
        isPending={isUnlockingAuthentication}
        onClose={closeDialog}
        onConfirm={handleUnlock}
      />

      <AuthenticationDisableDialog
        open={activeDialog === 'disable'}
        authentication={authentication}
        isPending={isDisablingAuthentication}
        onClose={closeDialog}
        onConfirm={handleDisable}
      />
    </div>
  );
}
