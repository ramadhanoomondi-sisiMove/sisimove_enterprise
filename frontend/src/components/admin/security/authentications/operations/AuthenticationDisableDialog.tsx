
'use client';

import { useState } from 'react';

import type {
  AdminAuthentication,
} from '@/features/admin/security/authentications/models';

import type {
  AdminDisableAuthenticationRequest,
} from '@/features/admin/security/authentications/models/admin-authentication-operations.model';

import { AuthenticationOperationConfirmation } from './AuthenticationOperationConfirmation';

export interface AuthenticationDisableDialogProps {
  readonly open: boolean;
  readonly authentication: AdminAuthentication;
  readonly isPending?: boolean;
  readonly onClose: () => void;
  readonly onConfirm: (
    payload: AdminDisableAuthenticationRequest,
  ) => void | Promise<void>;
}

export function AuthenticationDisableDialog({
  open,
  authentication,
  isPending = false,
  onClose,
  onConfirm,
}: AuthenticationDisableDialogProps) {
  const [reason, setReason] = useState('');

  const handleConfirm = async () => {
    const payload: AdminDisableAuthenticationRequest = {
      ...(reason.trim()
        ? { reason: reason.trim() }
        : {}),
    };

    await onConfirm(payload);
    setReason('');
  };

  const handleClose = () => {
    if (isPending) {
      return;
    }

    setReason('');
    onClose();
  };

  return (
    <AuthenticationOperationConfirmation
      open={open}
      title="Disable authentication"
      description={`Disable authentication ${authentication.publicId}? This changes its lifecycle state and may prevent the associated identity from authenticating.`}
      confirmLabel="Disable authentication"
      isPending={isPending}
      destructive
      onConfirm={handleConfirm}
      onCancel={handleClose}
    >
      <div className="space-y-1.5">
        <label
          htmlFor="authentication-disable-reason"
          className="text-sm font-medium text-foreground"
        >
          Disable reason
          <span className="ml-1 text-muted-foreground">
            (optional)
          </span>
        </label>

        <textarea
          id="authentication-disable-reason"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          maxLength={500}
          rows={3}
          placeholder="Enter the reason for disabling this authentication"
          disabled={isPending}
          className="w-full resize-y rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-50"
        />
      </div>
    </AuthenticationOperationConfirmation>
  );
}
