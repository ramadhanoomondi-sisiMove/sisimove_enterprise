
'use client';

import { useState } from 'react';

import type {
  AdminAuthentication,
} from '@/features/admin/security/authentications/models';

import type {
  AdminLockAuthenticationRequest,
} from '@/features/admin/security/authentications/models/admin-authentication-operations.model';

import { AuthenticationOperationConfirmation } from './AuthenticationOperationConfirmation';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationLockDialogProps {
  readonly open: boolean;
  readonly authentication: AdminAuthentication;
  readonly isPending?: boolean;
  readonly onClose: () => void;
  readonly onConfirm: (
    payload: AdminLockAuthenticationRequest,
  ) => void | Promise<void>;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationLockDialog({
  open,
  authentication,
  isPending = false,
  onClose,
  onConfirm,
}: AuthenticationLockDialogProps) {
  // ---------------------------------------------------------------------------
  // Form State
  // ---------------------------------------------------------------------------

  const [reason, setReason] = useState('');
  const [lockedUntil, setLockedUntil] = useState('');

  // ---------------------------------------------------------------------------
  // Expiration Validation
  // ---------------------------------------------------------------------------

  const parsedLockedUntil = lockedUntil
    ? new Date(lockedUntil)
    : undefined;

  const expirationTimestamp =
    parsedLockedUntil?.getTime();

  const invalidExpiration = Boolean(
    parsedLockedUntil &&
    (
      expirationTimestamp === undefined ||
      !Number.isFinite(expirationTimestamp)
    ),
  );

  // ---------------------------------------------------------------------------
  // Confirmation
  // ---------------------------------------------------------------------------

  const handleConfirm = async () => {
    if (isPending || invalidExpiration) {
      return;
    }

    const now = new Date();

    // Revalidate against the current time at confirmation.
    const confirmedExpiration = lockedUntil
      ? new Date(lockedUntil)
      : undefined;

    if (
      confirmedExpiration &&
      (
        !Number.isFinite(confirmedExpiration.getTime()) ||
        confirmedExpiration.getTime() <= now.getTime()
      )
    ) {
      return;
    }

    const payload: AdminLockAuthenticationRequest = {
      lockedAt: now.toISOString(),

      ...(confirmedExpiration
        ? {
            lockedUntil: confirmedExpiration.toISOString(),
          }
        : {}),

      ...(reason.trim()
        ? {
            reason: reason.trim(),
          }
        : {}),
    };

    await onConfirm(payload);

    setReason('');
    setLockedUntil('');
  };

  // ---------------------------------------------------------------------------
  // Close
  // ---------------------------------------------------------------------------

  const handleClose = () => {
    if (isPending) {
      return;
    }

    setReason('');
    setLockedUntil('');
    onClose();
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <AuthenticationOperationConfirmation
      open={open}
      title="Lock authentication"
      description={`Lock the authentication record ${authentication.publicId}. The backend will enforce the resulting lifecycle state.`}
      confirmLabel="Lock authentication"
      isPending={isPending}
      destructive
      onConfirm={handleConfirm}
      onCancel={handleClose}
    >
      <div className="space-y-4">
        {/* Lock Reason */}

        <div className="space-y-1.5">
          <label
            htmlFor="authentication-lock-reason"
            className="text-sm font-medium text-foreground"
          >
            Lock reason

            <span className="ml-1 text-muted-foreground">
              (optional)
            </span>
          </label>

          <input
            id="authentication-lock-reason"
            type="text"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            maxLength={200}
            placeholder="Enter a reason accepted by the backend"
            disabled={isPending}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
          />

          <p className="text-xs text-muted-foreground">
            The backend validates the reason against its supported
            authentication failure reasons.
          </p>
        </div>

        {/* Lock Expiration */}

        <div className="space-y-1.5">
          <label
            htmlFor="authentication-locked-until"
            className="text-sm font-medium text-foreground"
          >
            Lock expiration

            <span className="ml-1 text-muted-foreground">
              (optional)
            </span>
          </label>

          <input
            id="authentication-locked-until"
            type="datetime-local"
            value={lockedUntil}
            onChange={(event) => setLockedUntil(event.target.value)}
            disabled={isPending}
            aria-invalid={invalidExpiration}
            aria-describedby="authentication-lock-expiration-help"
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
          />

          {invalidExpiration && (
            <p
              className="text-xs text-destructive"
              role="alert"
            >
              The expiration must be a valid date and time.
            </p>
          )}

          <p
            id="authentication-lock-expiration-help"
            className="text-xs text-muted-foreground"
          >
            Leave empty for a lock without an expiration timestamp.
          </p>
        </div>
      </div>
    </AuthenticationOperationConfirmation>
  );
}

export default AuthenticationLockDialog;
