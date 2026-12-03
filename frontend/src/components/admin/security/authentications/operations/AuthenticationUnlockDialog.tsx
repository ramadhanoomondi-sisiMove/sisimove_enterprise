
'use client';

import type {
  AdminAuthentication,
} from '@/features/admin/security/authentications/models';

import { AuthenticationOperationConfirmation } from './AuthenticationOperationConfirmation';

export interface AuthenticationUnlockDialogProps {
  readonly open: boolean;
  readonly authentication: AdminAuthentication;
  readonly isPending?: boolean;
  readonly onClose: () => void;
  readonly onConfirm: () => void | Promise<void>;
}

export function AuthenticationUnlockDialog({
  open,
  authentication,
  isPending = false,
  onClose,
  onConfirm,
}: AuthenticationUnlockDialogProps) {
  return (
    <AuthenticationOperationConfirmation
      open={open}
      title="Unlock authentication"
      description={`Unlock authentication ${authentication.publicId}? The backend will determine whether the operation is permitted and update its lifecycle state.`}
      confirmLabel="Unlock authentication"
      isPending={isPending}
      onConfirm={onConfirm}
      onCancel={onClose}
    >
      <div className="rounded-lg border border-border bg-muted/40 p-3">
        <p className="text-sm text-muted-foreground">
          This operation does not require a request body. Any
          authorization and lifecycle validation will be performed
          by the backend.
        </p>
      </div>
    </AuthenticationOperationConfirmation>
  );
}
