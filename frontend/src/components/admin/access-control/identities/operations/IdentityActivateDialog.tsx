'use client';

import { useState } from 'react';
import { Button, Dialog } from '@/components/ui';
import { useAdminIdentityOperations } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentityActivateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
  readonly identityLabel?: string;
}

export function IdentityActivateDialog({
  open,
  onOpenChange,
  identityPublicId,
  identityLabel,
}: IdentityActivateDialogProps) {
  const { activateIdentityAsync, isActivatingIdentity } =
    useAdminIdentityOperations();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleConfirm = async () => {
    setErrorMessage(null);

    try {
      await activateIdentityAsync({ identityPublicId });
      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The identity could not be activated.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isActivatingIdentity) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Activate identity"
      description={`Confirm activation of ${identityLabel ?? identityPublicId}.`}
      size="md"
      closeOnBackdropClick={!isActivatingIdentity}
      closeOnEscape={!isActivatingIdentity}
      showCloseButton={!isActivatingIdentity}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isActivatingIdentity}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            loading={isActivatingIdentity}
            onClick={handleConfirm}
          >
            Activate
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