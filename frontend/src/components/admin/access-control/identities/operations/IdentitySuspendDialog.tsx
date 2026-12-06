'use client';

import { useState } from 'react';
import { Button, Dialog } from '@/components/ui';
import { useAdminIdentityOperations } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentitySuspendDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
  readonly identityLabel?: string;
}

export function IdentitySuspendDialog({
  open,
  onOpenChange,
  identityPublicId,
  identityLabel,
}: IdentitySuspendDialogProps) {
  const { suspendIdentityAsync, isSuspendingIdentity } =
    useAdminIdentityOperations();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleConfirm = async () => {
    setErrorMessage(null);

    try {
      await suspendIdentityAsync({ identityPublicId });
      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The identity could not be suspended.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isSuspendingIdentity) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Suspend identity"
      description={`Confirm suspension of ${identityLabel ?? identityPublicId}.`}
      size="md"
      closeOnBackdropClick={!isSuspendingIdentity}
      closeOnEscape={!isSuspendingIdentity}
      showCloseButton={!isSuspendingIdentity}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isSuspendingIdentity}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            loading={isSuspendingIdentity}
            onClick={handleConfirm}
          >
            Suspend
          </Button>
        </div>
      }
    >
      {errorMessage && (
        <IdentityInlineAlert variant="error">
          {errorMessage}
        </IdentityInlineAlert>
      )}
    </Dialog>
  );
}