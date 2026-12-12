
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Assignment
// -----------------------------------------------------------------------------
//
// Displays and manages the administrator assigned to a support case.
//
// Responsibilities:
//
// - Display the current case assignee.
// - Display available administrators for assignment.
// - Allow selection of an administrator.
// - Trigger assignment through a parent callback.
// - Trigger unassignment through a parent callback.
// - Reflect assignment and unassignment loading states.
// - Display optional assignment errors.
// - Manage local administrator selection state.
//
// This component does not perform API requests or directly mutate case records.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import { useState } from 'react';

import {
  UserRound,
  UserRoundPlus,
  UserRoundX,
} from 'lucide-react';

// =============================================================================
// UI
// =============================================================================

import { Select } from '@/components/ui';

import type {
  SelectOption,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCaseAssignmentProps {
  /** Currently assigned administrator public ID. */
  assignedToPublicId?: string;

  /** Available administrators who can receive support cases. */
  assigneeOptions: SelectOption[];

  /** Called when the administrator confirms assignment. */
  onAssign: (assignedToPublicId: string) => void;

  /** Called when the current assignment should be removed. */
  onUnassign: () => void;

  /** Whether assignment is currently being submitted. */
  isAssigning?: boolean;

  /** Whether unassignment is currently being submitted. */
  isUnassigning?: boolean;

  /** Whether assignment controls are disabled. */
  disabled?: boolean;

  /** Optional assignment error message. */
  error?: string;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseAssignment({
  assignedToPublicId,
  assigneeOptions,
  onAssign,
  onUnassign,
  isAssigning = false,
  isUnassigning = false,
  disabled = false,
  error,
  className,
}: AdminSupportCaseAssignmentProps) {
  // ===========================================================================
  // Local State
  // ===========================================================================

  /**
   * Owns the administrator selection locally.
   *
   * The parent supplies a key based on the current case assignment.
   * When the server assignment changes, this component remounts and
   * initializes the selection from the latest assignedToPublicId.
   */
  const [selectedAssigneePublicId, setSelectedAssigneePublicId] =
    useState(assignedToPublicId ?? '');

  // ===========================================================================
  // Derived State
  // ===========================================================================

  const isAssigned = Boolean(assignedToPublicId);

  const isBusy = isAssigning || isUnassigning;

  const isDisabled = disabled || isBusy;

  const hasSelection =
    selectedAssigneePublicId.trim().length > 0;

  const isSameAssignee =
    selectedAssigneePublicId === assignedToPublicId;

  const canAssign =
    hasSelection &&
    !isSameAssignee &&
    !isDisabled;

  const canUnassign =
    isAssigned &&
    !isDisabled;

  // ===========================================================================
  // Event Handlers
  // ===========================================================================

  /**
   * Updates the locally selected administrator.
   */
  const handleSelectionChange = (
    publicId: string,
  ): void => {
    setSelectedAssigneePublicId(publicId);
  };

  /**
   * Requests assignment to the selected administrator.
   */
  const handleAssign = (): void => {
    if (!canAssign) {
      return;
    }

    onAssign(selectedAssigneePublicId);
  };

  /**
   * Requests removal of the current assignment.
   */
  const handleUnassign = (): void => {
    if (!canUnassign) {
      return;
    }

    onUnassign();
  };

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <section
      aria-labelledby="support-case-assignment-heading"
      className={className}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
        {/* ------------------------------------------------------------------ */}
        {/* Section Heading                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex items-center gap-2">
          <UserRound
            className="h-5 w-5 text-slate-500 dark:text-slate-400"
            aria-hidden="true"
          />

          <h2
            id="support-case-assignment-heading"
            className="text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            Case assignment
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage the administrator responsible for handling this case.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* Current Assignee                                                   */}
        {/* ------------------------------------------------------------------ */}

        <div className="mt-4 rounded-lg bg-slate-50 p-3 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 dark:bg-slate-800 dark:text-slate-300">
              <UserRound
                className="h-4 w-4"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Current assignee
              </p>

              <p className="mt-1 break-all text-sm font-semibold text-slate-900 dark:text-slate-100">
                {assignedToPublicId || 'Unassigned'}
              </p>
            </div>

            <span
              className={
                isAssigned
                  ? 'rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700 dark:bg-green-950/40 dark:text-green-400'
                  : 'rounded-full bg-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400'
              }
            >
              {isAssigned ? 'Assigned' : 'Unassigned'}
            </span>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Assignee Selection                                                 */}
        {/* ------------------------------------------------------------------ */}

        <div className="mt-5">
          <Select
            id="support-case-assignee"
            label="Select administrator"
            helperText="Choose an administrator to assign this case to."
            options={assigneeOptions}
            value={selectedAssigneePublicId}
            onChange={(event) =>
              handleSelectionChange(event.target.value)
            }
            disabled={isDisabled}
            fullWidth
          />
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Assignment Actions                                                 */}
        {/* ------------------------------------------------------------------ */}

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAssign}
            disabled={!canAssign}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <UserRoundPlus
              className="h-4 w-4"
              aria-hidden="true"
            />

            {isAssigning ? 'Assigning...' : 'Assign case'}
          </button>

          {isAssigned ? (
            <button
              type="button"
              onClick={handleUnassign}
              disabled={!canUnassign}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
            >
              <UserRoundX
                className="h-4 w-4"
                aria-hidden="true"
              />

              {isUnassigning ? 'Unassigning...' : 'Unassign'}
            </button>
          ) : null}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Assignment Feedback                                                */}
        {/* ------------------------------------------------------------------ */}

        {error ? (
          <p
            role="alert"
            className="mt-3 text-sm text-red-600 dark:text-red-400"
          >
            {error}
          </p>
        ) : null}

        {isSameAssignee && hasSelection ? (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            This administrator is already assigned to the case.
          </p>
        ) : null}
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportCaseAssignment;
