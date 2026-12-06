'use client';

import { useState } from 'react';
import { Button, Dialog } from '@/components/ui';
import { useAdminIdentityOperations } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentityCloseDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
  readonly identityLabel?: string;
}

export function IdentityCloseDialog({
  open,
  onOpenChange,
  identityPublicId,
  identityLabel,
}: IdentityCloseDialogProps) {
  const { closeIdentityAsync, isClosingIdentity } =
    useAdminIdentityOperations();

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleConfirm = async () => {
    setErrorMessage(null);

    try {
      await closeIdentityAsync({ identityPublicId });
      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The identity could not be closed.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isClosingIdentity) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Close identity"
      description={`You are about to close ${identityLabel ?? identityPublicId}. Confirm that you want to proceed.`}
      size="md"
      closeOnBackdropClick={!isClosingIdentity}
      closeOnEscape={!isClosingIdentity}
      showCloseButton={!isClosingIdentity}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isClosingIdentity}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            loading={isClosingIdentity}
            onClick={handleConfirm}
          >
            Close identity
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