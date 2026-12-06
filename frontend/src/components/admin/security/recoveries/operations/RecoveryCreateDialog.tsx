
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Create Dialog
// -----------------------------------------------------------------------------

import {
  useState,
  type FormEvent,
} from 'react';

import {
  Button,
  Dialog,
  Input,
  Select,
} from '@/components/ui';

import {
  AdminRecoveryType,
} from '@/features/admin/security/recoveries/models';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoveryCreateDialogValues {
  type: AdminRecoveryType;
  expiresAt: string;
}

export interface RecoveryCreateDialogProps {
  open: boolean;
  isSubmitting?: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (values: RecoveryCreateDialogValues) => void;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const RECOVERY_TYPE_OPTIONS = [
  {
    label: 'Password reset',
    value: AdminRecoveryType.PASSWORD_RESET,
  },
  {
    label: 'Account recovery',
    value: AdminRecoveryType.ACCOUNT_RECOVERY,
  },
];

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function isValidExpiryDate(value: string): boolean {
  if (!value.trim()) return false;

  const timestamp = Date.parse(value);

  return Number.isFinite(timestamp) && timestamp > Date.now();
}

// -----------------------------------------------------------------------------
// Recovery Create Dialog
// -----------------------------------------------------------------------------

export function RecoveryCreateDialog({
  open,
  isSubmitting = false,
  onOpenChange,
  onSubmit,
}: RecoveryCreateDialogProps) {
  // ---------------------------------------------------------------------------
  // Form State
  // ---------------------------------------------------------------------------

  const [type, setType] = useState<AdminRecoveryType>(
    AdminRecoveryType.PASSWORD_RESET,
  );

  const [expiresAt, setExpiresAt] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  // ---------------------------------------------------------------------------
  // Derived Validation
  // ---------------------------------------------------------------------------

  const isExpiryValid = isValidExpiryDate(expiresAt);

  const expiryError = hasSubmitted
    ? !expiresAt
      ? 'Expiry date and time are required.'
      : !isExpiryValid
        ? 'Choose a valid expiry date and time in the future.'
        : undefined
    : undefined;

  const isFormValid = isExpiryValid;

  // ---------------------------------------------------------------------------
  // Close Handler
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean) {
    if (isSubmitting && !nextOpen) {
      return;
    }

    if (!nextOpen) {
      setType(AdminRecoveryType.PASSWORD_RESET);
      setExpiresAt('');
      setHasSubmitted(false);
    }

    onOpenChange(nextOpen);
  }

  // ---------------------------------------------------------------------------
  // Submit Handler
  // ---------------------------------------------------------------------------

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    setHasSubmitted(true);

    if (!isFormValid) return;

    onSubmit({
      type,
      expiresAt: new Date(expiresAt).toISOString(),
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Create recovery"
      description={
        'Create a recovery request for the authenticated identity. ' +
        'The identity is derived by the backend from your session.'
      }
      size="md"
      closeOnBackdropClick={!isSubmitting}
      closeOnEscape={!isSubmitting}
      showCloseButton={!isSubmitting}
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="recovery-create-form"
            loading={isSubmitting}
            disabled={!isFormValid}
          >
            Create recovery
          </Button>
        </>
      }
    >
      <form
        id="recovery-create-form"
        onSubmit={handleSubmit}
        className="space-y-5"
        noValidate
      >
        <Select
          id="recovery-type"
          label="Recovery type"
          value={type}
          onChange={(event) => {
            setType(event.target.value as AdminRecoveryType);
          }}
          options={RECOVERY_TYPE_OPTIONS}
          helperText="Select the type of recovery request to create."
          disabled={isSubmitting}
          required
          fullWidth
        />

        <Input
          id="recovery-expires-at"
          type="datetime-local"
          label="Expiry date and time"
          value={expiresAt}
          onChange={(event) => {
            setExpiresAt(event.target.value);
          }}
          error={expiryError}
          helperText={
            !expiryError
              ? 'The recovery request must expire in the future.'
              : undefined
          }
          disabled={isSubmitting}
          required
          fullWidth
        />

        <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--background-subtle)] p-3">
          <p className="text-sm font-medium text-[var(--foreground)]">
            Identity handling
          </p>

          <p className="mt-1 text-sm leading-5 text-[var(--foreground-muted)]">
            The authenticated identity will be resolved by the
            backend. No identity identifier or recovery token
            needs to be supplied here.
          </p>
        </div>
      </form>
    </Dialog>
  );
}
