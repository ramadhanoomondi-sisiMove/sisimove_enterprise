
'use client';

import { AuthenticationOperationConfirmation } from './AuthenticationOperationConfirmation';

export interface AuthenticationActivateDialogProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function AuthenticationActivateDialog({
  open,
  onClose,
}: AuthenticationActivateDialogProps) {
  return (
    <AuthenticationOperationConfirmation
      open={open}
      title="Authentication activation"
      description="Activation is currently handled by the public onboarding workflow."
      showConfirm={false}
      cancelLabel="Close"
      onCancel={onClose}
    >
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm font-medium text-amber-900">
          Administrative activation is not available.
        </p>

        <p className="mt-1 text-sm text-amber-800">
          The current backend exposes activation under the onboarding
          contract, not as an authenticated administrative operation.
          Use the established onboarding workflow instead.
        </p>
      </div>
    </AuthenticationOperationConfirmation>
  );
}
