'use client';

import { useState } from 'react';
import { Button, Dialog, Input } from '@/components/ui';
import { useAdminIdentityOperations } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentityChangeEmailDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
  readonly currentEmail?: string;
}

export function IdentityChangeEmailDialog({
  open,
  onOpenChange,
  identityPublicId,
  currentEmail = '',
}: IdentityChangeEmailDialogProps) {
  const { changeIdentityEmailAsync, isChangingIdentityEmail } =
    useAdminIdentityOperations();

  const [email, setEmail] = useState(currentEmail);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    const normalizedEmail = email.trim();

    if (!normalizedEmail) {
      setErrorMessage('Enter the new email address.');
      return;
    }

    setErrorMessage(null);

    try {
      await changeIdentityEmailAsync({
        identityPublicId,
        payload: { email: normalizedEmail },
      });

      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The email address could not be changed.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isChangingIdentityEmail) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Change email address"
      description="Enter the new email address for this identity."
      size="md"
      closeOnBackdropClick={!isChangingIdentityEmail}
      closeOnEscape={!isChangingIdentityEmail}
      showCloseButton={!isChangingIdentityEmail}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isChangingIdentityEmail}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            loading={isChangingIdentityEmail}
            onClick={handleSubmit}
          >
            Save email
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="New email address"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="name@example.com"
          autoComplete="email"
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