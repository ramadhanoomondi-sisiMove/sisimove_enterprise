'use client';

import { useState } from 'react';
import { Button, Dialog, Textarea } from '@/components/ui';
import { useAdminIdentityRoleAssignments } from '@/features/admin/access-control/identities/hooks';
import { IdentityInlineAlert } from '../feedback';

export interface IdentityRevokeRoleDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly identityPublicId: string;
  readonly rolePublicId: string;
  readonly roleLabel?: string;
}

export function IdentityRevokeRoleDialog({
  open,
  onOpenChange,
  identityPublicId,
  rolePublicId,
  roleLabel,
}: IdentityRevokeRoleDialogProps) {
  const {
    revokeIdentityRoleAsync,
    isRevokingIdentityRole,
  } = useAdminIdentityRoleAssignments(identityPublicId);

  const [reason, setReason] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async () => {
    const normalizedReason = reason.trim();

    if (!normalizedReason) {
      setErrorMessage('A reason is required to revoke this role.');
      return;
    }

    setErrorMessage(null);

    try {
      await revokeIdentityRoleAsync({
        identityPublicId,
        rolePublicId,
        payload: { reason: normalizedReason },
      });

      setReason('');
      onOpenChange(false);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'The role assignment could not be revoked.',
      );
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isRevokingIdentityRole) {
          setErrorMessage(null);
          onOpenChange(nextOpen);
        }
      }}
      title="Revoke role assignment"
      description={`Revoke ${roleLabel ?? rolePublicId} from this identity. Provide a reason to continue.`}
      size="md"
      closeOnBackdropClick={!isRevokingIdentityRole}
      closeOnEscape={!isRevokingIdentityRole}
      showCloseButton={!isRevokingIdentityRole}
      footer={
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={isRevokingIdentityRole}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="danger"
            loading={isRevokingIdentityRole}
            onClick={handleSubmit}
          >
            Revoke role
          </Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Textarea
          label="Revocation reason"
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          placeholder="Explain why this role assignment is being revoked"
          rows={4}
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