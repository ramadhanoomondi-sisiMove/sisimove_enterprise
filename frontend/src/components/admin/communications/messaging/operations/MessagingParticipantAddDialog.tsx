
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Participant Add Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Capture the member public ID.
// - Select the participant role.
// - Delegate participant addition to the parent.
// - Support loading and disabled states.
// - Keep API and mutation logic outside the presentation component.
//
// -----------------------------------------------------------------------------

import {
  useState,
  type FormEvent,
} from 'react';

import {
  Button,
  Dialog,
} from '@/components/ui';

import {
  AdminMessagingParticipantRole,
} from '@/features/admin/communications/messaging/models/admin-messaging-participant.enums';

// =============================================================================
// Types
// =============================================================================

export interface MessagingParticipantAddPayload {
  readonly memberPublicId: string;
  readonly role: AdminMessagingParticipantRole;
}

export interface MessagingParticipantAddDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAdd: (payload: MessagingParticipantAddPayload) => void;
  readonly isAdding?: boolean;
}

// =============================================================================
// Messaging Participant Add Dialog
// =============================================================================

export function MessagingParticipantAddDialog({
  open,
  onOpenChange,
  onAdd,
  isAdding = false,
}: MessagingParticipantAddDialogProps) {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [memberPublicId, setMemberPublicId] = useState('');

  const [role, setRole] = useState<AdminMessagingParticipantRole>(
    AdminMessagingParticipantRole.PASSENGER,
  );

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------

  function handleOpenChange(nextOpen: boolean): void {
    if (!nextOpen && isAdding) {
      return;
    }

    if (!nextOpen) {
      setMemberPublicId('');
      setRole(AdminMessagingParticipantRole.PASSENGER);
    }

    onOpenChange(nextOpen);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();

    const normalizedMemberPublicId = memberPublicId.trim();

    if (!normalizedMemberPublicId || isAdding) {
      return;
    }

    onAdd({
      memberPublicId: normalizedMemberPublicId,
      role,
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title="Add participant"
      description="Add a member to this messaging conversation."
      size="md"
      closeOnBackdropClick={!isAdding}
      closeOnEscape={!isAdding}
      showCloseButton={!isAdding}
    >
      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Member Public ID */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-participant-member"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Member public ID
            <span className="ml-1 text-[var(--danger)]">*</span>
          </label>

          <input
            id="messaging-participant-member"
            type="text"
            value={memberPublicId}
            onChange={(event) =>
              setMemberPublicId(event.target.value)
            }
            placeholder="Enter member public ID"
            required
            disabled={isAdding}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--primary)]"
          />
        </div>

        {/* Participant Role */}

        <div className="space-y-2">
          <label
            htmlFor="messaging-participant-role"
            className="block text-sm font-medium text-[var(--foreground)]"
          >
            Participant role
          </label>

          <select
            id="messaging-participant-role"
            value={role}
            onChange={(event) =>
              setRole(
                event.target.value as AdminMessagingParticipantRole,
              )
            }
            disabled={isAdding}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          >
            <option value={AdminMessagingParticipantRole.PROVIDER}>
              Provider
            </option>

            <option value={AdminMessagingParticipantRole.PASSENGER}>
              Passenger
            </option>
          </select>
        </div>

        {/* Actions */}

        <div className="flex justify-end gap-2 border-t border-[var(--border)] pt-4">
          <Button
            type="button"
            size="md"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isAdding}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            size="md"
            variant="primary"
            loading={isAdding}
            disabled={!memberPublicId.trim()}
          >
            Add participant
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
