'use client';

import { useState } from 'react';
import { Button, Dialog, Input } from '@/components/ui';
import { useAdminIdentityRoleAssignments } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentityAssignRoleDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
}

export function IdentityAssignRoleDialog({
  open,
  onOpenChange,
  identityPublicId,
}: IdentityAssignRoleDialogProps) {
  const {
    assignIdentityRoleAsync,
    isAssigningIdentityRole,
  } = useAdminIdentityRoleAssignments(identityPublicId);

  const [rolePublicId, setRolePublicId] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    const normalizedRolePublicId = rolePublicId.trim();

    if (!normalizedRolePublicId) {
      setErrorMessage('Enter the role public ID.');
      return;
    }

    setErrorMessage(null);

    try {
      await assignIdentityRoleAsync({
        identityPublicId,
        payload: {
          rolePublicId: normalizedRolePublicId,
          ...(expiresAt
            ? { expiresAt: new Date(expiresAt).toISOString() }
            : {}),
        },
      });

      setRolePublicId('');
      setExpiresAt('');
      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The role could not be assigned.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isAssigningIdentityRole) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Assign role"
      description="Assign a role to this identity. An expiry date is optional."
      size="md"
      closeOnBackdropClick={!isAssigningIdentityRole}
      closeOnEscape={!isAssigningIdentityRole}
      showCloseButton={!isAssigningIdentityRole}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isAssigningIdentityRole}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            loading={isAssigningIdentityRole}
            onClick={handleSubmit}
          >
            Assign role
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="Role public ID"
          value={rolePublicId}
          onChange={(event) => setRolePublicId(event.target.value)}
          placeholder="Enter role public ID"
          fullWidth
        />

        <Input
          label="Expires at (optional)"
          type="datetime-local"
          value={expiresAt}
          onChange={(event) => setExpiresAt(event.target.value)}
          helperText="Leave blank for an assignment without an expiry date."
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