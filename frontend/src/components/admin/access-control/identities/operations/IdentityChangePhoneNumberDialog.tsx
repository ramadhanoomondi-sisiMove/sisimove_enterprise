'use client';

import { useState } from 'react';
import { Button, Dialog, Input } from '@/components/ui';
import { useAdminIdentityOperations } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentityChangePhoneNumberDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
  readonly currentPhoneNumber?: string;
}

export function IdentityChangePhoneNumberDialog({
  open,
  onOpenChange,
  identityPublicId,
  currentPhoneNumber = '',
}: IdentityChangePhoneNumberDialogProps) {
  const {
    changeIdentityPhoneNumberAsync,
    isChangingIdentityPhoneNumber,
  } = useAdminIdentityOperations();

  const [phoneNumber, setPhoneNumber] = useState(currentPhoneNumber);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    const normalizedPhoneNumber = phoneNumber.trim();

    if (!normalizedPhoneNumber) {
      setErrorMessage('Enter the new phone number.');
      return;
    }

    setErrorMessage(null);

    try {
      await changeIdentityPhoneNumberAsync({
        identityPublicId,
        payload: { phoneNumber: normalizedPhoneNumber },
      });

      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The phone number could not be changed.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isChangingIdentityPhoneNumber) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Change phone number"
      description="Enter the new phone number for this identity."
      size="md"
      closeOnBackdropClick={!isChangingIdentityPhoneNumber}
      closeOnEscape={!isChangingIdentityPhoneNumber}
      showCloseButton={!isChangingIdentityPhoneNumber}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isChangingIdentityPhoneNumber}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            loading={isChangingIdentityPhoneNumber}
            onClick={handleSubmit}
          >
            Save phone number
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="New phone number"
          type="tel"
          value={phoneNumber}
          onChange={(event) => setPhoneNumber(event.target.value)}
          placeholder="+254..."
          autoComplete="tel"
          fullWidth
        />

        {errorMessage && (
          <IdentityInlineAlert variant="error">
            {errorMessage}
          </IdentityInlineAlert>
        )}
      </div>
    </Dialog>
  );
}