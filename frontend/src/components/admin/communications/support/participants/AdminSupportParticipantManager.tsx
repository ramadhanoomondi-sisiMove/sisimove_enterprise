
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Participant Manager
// -----------------------------------------------------------------------------
//
// Provides administrative participant management for a support case.
//
// Responsibilities:
//
// - Display the current participant collection.
// - Provide a member selector for adding participants.
// - Provide a participant role selector.
// - Trigger participant registration through a parent callback.
// - Provide participant removal actions.
// - Reflect add and remove loading states.
// - Display optional operation errors.
// - Delegate all API mutations to parent callbacks.
//
// Supported participant roles:
//
// - REQUESTER
// - RESPONDENT
// - SUPPORT_AGENT
// - REVIEWER
//
// This component does not perform API requests or determine authorization.
//
// -----------------------------------------------------------------------------

import {
  UserPlus,
  Users,
  UserRoundX,
} from 'lucide-react';

import { Select } from '@/components/ui';

import type { SelectOption } from '@/components/ui';

import type {
  AdminSupportParticipant,
  AdminSupportParticipantRole,
} from '@/features/admin/communications/support';

import { AdminSupportParticipantList } from './AdminSupportParticipantList';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportParticipantManagerProps {
  /** Current participants associated with the support case. */
  participants: readonly AdminSupportParticipant[];

  /** Available members who can be added to the case. */
  memberOptions: SelectOption[];

  /** Currently selected member public ID. */
  selectedMemberPublicId: string;

  /** Currently selected participant role. */
  selectedRole: AdminSupportParticipantRole;

  /** Called when the selected member changes. */
  onMemberChange: (memberPublicId: string) => void;

  /** Called when the selected participant role changes. */
  onRoleChange: (role: AdminSupportParticipantRole) => void;

  /** Called when a participant is added. */
  onAddParticipant: (
    memberPublicId: string,
    role: AdminSupportParticipantRole,
  ) => void;

  /** Called when an existing participant is removed. */
  onRemoveParticipant: (participantPublicId: string) => void;

  /** Whether participants are loading. */
  isLoading?: boolean;

  /** Whether participant retrieval failed. */
  isError?: boolean;

  /** Optional participant retrieval error. */
  loadError?: Error | null;

  /** Whether participant registration is processing. */
  isAdding?: boolean;

  /** Public ID of the participant currently being removed. */
  pendingRemovalPublicId?: string | null;

  /** Whether participant mutations are disabled. */
  disabled?: boolean;

  /** Optional participant registration error. */
  addError?: string;

  /** Optional participant removal error. */
  removeError?: string;

  /** Called when the administrator retries participant retrieval. */
  onRetry?: () => void;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Role Options
// =============================================================================

const PARTICIPANT_ROLE_OPTIONS: SelectOption[] = [
  {
    value: 'REQUESTER',
    label: 'Requester',
  },
  {
    value: 'RESPONDENT',
    label: 'Respondent',
  },
  {
    value: 'SUPPORT_AGENT',
    label: 'Support agent',
  },
  {
    value: 'REVIEWER',
    label: 'Reviewer',
  },
];

// =============================================================================
// Component
// =============================================================================

export function AdminSupportParticipantManager({
  participants,
  memberOptions,
  selectedMemberPublicId,
  selectedRole,
  onMemberChange,
  onRoleChange,
  onAddParticipant,
  onRemoveParticipant,
  isLoading = false,
  isError = false,
  loadError = null,
  isAdding = false,
  pendingRemovalPublicId = null,
  disabled = false,
  addError,
  removeError,
  onRetry,
  className,
}: AdminSupportParticipantManagerProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const isBusy =
    disabled ||
    isAdding ||
    Boolean(pendingRemovalPublicId);

  const canAddParticipant =
    selectedMemberPublicId.trim().length > 0 &&
    !isBusy;

  const activeParticipants = participants.filter(
    (participant) => participant.isActive,
  );

  // ---------------------------------------------------------------------------
  // Event Handlers
  // ---------------------------------------------------------------------------

  const handleAddParticipant = (): void => {
    if (!canAddParticipant) {
      return;
    }

    onAddParticipant(
      selectedMemberPublicId,
      selectedRole,
    );
  };

  const handleRemoveParticipant = (
    participantPublicId: string,
  ): void => {
    if (isBusy) {
      return;
    }

    onRemoveParticipant(participantPublicId);
  };

  // ---------------------------------------------------------------------------
  // Participant Actions
  // ---------------------------------------------------------------------------

  const renderParticipantActions = (
    participant: AdminSupportParticipant,
  ) => {
    const isRemoving =
      pendingRemovalPublicId === participant.publicId;

    if (!participant.isActive) {
      return null;
    }

    return (
      <button
        type="button"
        onClick={() =>
          handleRemoveParticipant(participant.publicId)
        }
        disabled={isBusy}
        aria-label={`Remove participant ${participant.memberPublicId}`}
        className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
      >
        <UserRoundX
          className="h-4 w-4"
          aria-hidden="true"
        />

        {isRemoving ? 'Removing...' : 'Remove'}
      </button>
    );
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-labelledby="support-participant-manager-heading"
      className={className}
    >
      <div className="flex flex-col gap-6">
        {/* ------------------------------------------------------------------ */}
        {/* Participant Management Header                                      */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Users
                className="h-5 w-5 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />

              <h2
                id="support-participant-manager-heading"
                className="text-base font-semibold text-slate-900 dark:text-slate-100"
              >
                Participant management
              </h2>
            </div>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Manage members participating in this support case.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Users
              className="h-4 w-4"
              aria-hidden="true"
            />

            <span>
              {activeParticipants.length} active
            </span>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Add Participant                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center gap-2">
            <UserPlus
              className="h-5 w-5 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />

            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Add participant
            </h3>
          </div>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Select a member and assign their role in this case.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <Select
                id="support-participant-member"
                label="Member"
                options={memberOptions}
                value={selectedMemberPublicId}
                onChange={(event) =>
                    onMemberChange(event.target.value)
                }
                disabled={isBusy}
                fullWidth
                />

            <Select
              id="support-participant-role"
              label="Participant role"
              options={PARTICIPANT_ROLE_OPTIONS}
              value={selectedRole}
              onChange={(event) =>
                onRoleChange(
                  event.target.value as AdminSupportParticipantRole,
                )
              }
              disabled={isBusy}
              fullWidth
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Participant access is subject to case permissions.
            </p>

            <button
              type="button"
              onClick={handleAddParticipant}
              disabled={!canAddParticipant}
              aria-busy={isAdding}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <UserPlus
                className="h-4 w-4"
                aria-hidden="true"
              />

              {isAdding ? 'Adding participant...' : 'Add participant'}
            </button>
          </div>

          {addError ? (
            <p
              role="alert"
              className="mt-3 text-sm text-red-600 dark:text-red-400"
            >
              {addError}
            </p>
          ) : null}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Participant Removal Feedback                                      */}
        {/* ------------------------------------------------------------------ */}

        {removeError ? (
          <p
            role="alert"
            className="text-sm text-red-600 dark:text-red-400"
          >
            {removeError}
          </p>
        ) : null}

        {/* ------------------------------------------------------------------ */}
        {/* Participant Collection                                             */}
        {/* ------------------------------------------------------------------ */}

        <div>
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Case participants
            </h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              View participant roles and participation history.
            </p>
          </div>

          <AdminSupportParticipantList
            participants={participants}
            isLoading={isLoading}
            isError={isError}
            error={loadError}
            onRetry={onRetry}
            renderActions={renderParticipantActions}
            disabled={disabled || isBusy}
          />
        </div>
      </div>
    </section>
  );
}

export default AdminSupportParticipantManager;
