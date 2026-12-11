
'use client';

import { useState } from 'react';

import { Button, Dialog } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceCreateDialogProps {
  readonly open: boolean;
  readonly isPending?: boolean;
  readonly onSubmit: (memberPublicId: string) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceCreateDialog({
  open,
  isPending = false,
  onSubmit,
  onClose,
}: NotificationPreferenceCreateDialogProps) {
  const [memberPublicId, setMemberPublicId] = useState('');

  const canSubmit =
    memberPublicId.trim().length > 0 && !isPending;

  const handleClose = () => {
    if (isPending) return;

    setMemberPublicId('');
    onClose();
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) return;

    onSubmit(memberPublicId.trim());
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) handleClose();
      }}
      title="Create notification preferences"
      description="Create a notification preference record for a member."
      size="sm"
      closeOnBackdropClick={!isPending}
      closeOnEscape={!isPending}
      showCloseButton={!isPending}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="notification-preference-create-form"
            size="sm"
            disabled={!canSubmit}
            loading={isPending}
          >
            Create preferences
          </Button>
        </div>
      }
    >
      <form
        id="notification-preference-create-form"
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <div className="space-y-1.5">
          <label
            htmlFor="notification-preference-member"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Member public ID *
          </label>

          <input
            id="notification-preference-member"
            value={memberPublicId}
            onChange={(event) =>
              setMemberPublicId(event.target.value)
            }
            placeholder="Enter member public ID"
            required
            disabled={isPending}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        <p className="text-xs text-[var(--foreground-secondary)]">
          The preference record will be created for the specified
          member. Preference values are managed separately.
        </p>
      </form>
    </Dialog>
  );
}

export default NotificationPreferenceCreateDialog;
