
'use client';

import { useState } from 'react';

import type {
  AdminAuthentication,
} from '@/features/admin/security/authentications/models';

import type {
  AdminLockAuthenticationRequest,
} from '@/features/admin/security/authentications/models/admin-authentication-operations.model';

import { AuthenticationOperationConfirmation } from './AuthenticationOperationConfirmation';

export interface AuthenticationLockDialogProps {
  readonly open: boolean;
  readonly authentication: AdminAuthentication;
  readonly isPending?: boolean;
  readonly onClose: () => void;
  readonly onConfirm: (
    payload: AdminLockAuthenticationRequest,
  ) => void | Promise<void>;
}

export function AuthenticationLockDialog({
  open,
  authentication,
  isPending = false,
  onClose,
  onConfirm,
}: AuthenticationLockDialogProps) {
  const [reason, setReason] = useState('');
  const [lockedUntil, setLockedUntil] = useState('');

  const parsedLockedUntil = lockedUntil
    ? new Date(lockedUntil)
    : undefined;

  const invalidExpiration = Boolean(
    parsedLockedUntil &&
    (
      Number.isNaN(parsedLockedUntil.getTime()) ||
      parsedLockedUntil.getTime() <= Date.now()
    ),
  );

  const handleConfirm = async () => {
    if (invalidExpiration) {
      return;
    }

    const payload: AdminLockAuthenticationRequest = {
      lockedAt: new Date().toISOString(),
      ...(lockedUntil && parsedLockedUntil
        ? { lockedUntil: parsedLockedUntil.toISOString() }
        : {}),
      ...(reason.trim()
        ? { reason: reason.trim() }
        : {}),
    };

    await onConfirm(payload);

    setReason('');
    setLockedUntil('');
  };

  const handleClose = () => {
    if (isPending) {
      return;
    }

    setReason('');
    setLockedUntil('');
    onClose();
  };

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
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
          />

          {invalidExpiration && (
            <p className="text-xs text-destructive">
              The expiration must be a valid future date and time.
            </p>
          )}

          <p className="text-xs text-muted-foreground">
            Leave empty for a lock without an expiration timestamp.
          </p>
        </div>
      </div>
    </AuthenticationOperationConfirmation>
  );
}
