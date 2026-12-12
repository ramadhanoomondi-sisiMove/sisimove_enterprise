
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Actions
// -----------------------------------------------------------------------------
//
// Provides administrative actions for managing a support case lifecycle.
//
// Supported backend actions:
//
// - Start case.
// - Wait for member.
// - Wait for internal action.
// - Resolve case.
// - Close case.
// - Cancel case.
//
// Responsibilities:
//
// - Display available lifecycle actions.
// - Respect parent-provided action availability.
// - Reflect individual action loading states.
// - Prevent duplicate submissions while an action is processing.
// - Display optional action errors.
// - Delegate all mutations to parent callbacks.
//
// This component does not perform API requests, determine lifecycle
// transitions, or enforce authorization rules.
//
// -----------------------------------------------------------------------------

import {
  Ban,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  UserRoundCheck,
  Wrench,
} from 'lucide-react';

// =============================================================================
// Types
// =============================================================================

export type AdminSupportCaseAction =
  | 'start'
  | 'wait-for-member'
  | 'wait-for-internal-action'
  | 'resolve'
  | 'close'
  | 'cancel';

export interface AdminSupportCaseActionsAvailability {
  start?: boolean;
  waitForMember?: boolean;
  waitForInternalAction?: boolean;
  resolve?: boolean;
  close?: boolean;
  cancel?: boolean;
}

export interface AdminSupportCaseActionsProps {
  /** Actions permitted by the parent for the current case. */
  availableActions: AdminSupportCaseActionsAvailability;

  /** Currently executing lifecycle action. */
  pendingAction?: AdminSupportCaseAction | null;

  /** Called when an action is selected. */
  onAction: (action: AdminSupportCaseAction) => void;

  /** Whether all actions are disabled. */
  disabled?: boolean;

  /** Optional action error message. */
  error?: string;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Action Configuration
// =============================================================================

interface ActionConfiguration {
  id: AdminSupportCaseAction;
  label: string;
  loadingLabel: string;
  description: string;
  icon: typeof Play;
  variant: 'primary' | 'secondary' | 'warning' | 'danger';
  available: boolean;
}

const ACTION_STYLES: Record<
  ActionConfiguration['variant'],
  string
> = {
  primary:
    'border-transparent bg-blue-600 text-white hover:bg-blue-700 focus-visible:ring-blue-500',

  secondary:
    'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 focus-visible:ring-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900',

  warning:
    'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 focus-visible:ring-amber-500 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:bg-amber-950/50',

  danger:
    'border-red-300 bg-red-50 text-red-700 hover:bg-red-100 focus-visible:ring-red-500 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/50',
};

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseActions({
  availableActions,
  pendingAction = null,
  onAction,
  disabled = false,
  error,
  className,
}: AdminSupportCaseActionsProps) {
  // ---------------------------------------------------------------------------
  // Action Configuration
  // ---------------------------------------------------------------------------

  const actions: ActionConfiguration[] = [
    {
      id: 'start',
      label: 'Start case',
      loadingLabel: 'Starting...',
      description: 'Begin handling this support case.',
      icon: Play,
      variant: 'primary',
      available: Boolean(availableActions.start),
    },
    {
      id: 'wait-for-member',
      label: 'Wait for member',
      loadingLabel: 'Updating...',
      description: 'Mark the case as waiting for the member.',
      icon: UserRoundCheck,
      variant: 'warning',
      available: Boolean(availableActions.waitForMember),
    },
    {
      id: 'wait-for-internal-action',
      label: 'Wait for internal action',
      loadingLabel: 'Updating...',
      description: 'Mark the case as waiting for internal action.',
      icon: Wrench,
      variant: 'warning',
      available: Boolean(
        availableActions.waitForInternalAction,
      ),
    },
    {
      id: 'resolve',
      label: 'Resolve case',
      loadingLabel: 'Resolving...',
      description: 'Mark the support case as resolved.',
      icon: CheckCircle2,
      variant: 'primary',
      available: Boolean(availableActions.resolve),
    },
    {
      id: 'close',
      label: 'Close case',
      loadingLabel: 'Closing...',
      description: 'Close the support case.',
      icon: Lock,
      variant: 'secondary',
      available: Boolean(availableActions.close),
    },
    {
      id: 'cancel',
      label: 'Cancel case',
      loadingLabel: 'Cancelling...',
      description: 'Cancel the support case.',
      icon: Ban,
      variant: 'danger',
      available: Boolean(availableActions.cancel),
    },
  ];

  const visibleActions = actions.filter(
    (action) => action.available,
  );

  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const isProcessing = pendingAction !== null;

  const isBusy = disabled || isProcessing;

  // ---------------------------------------------------------------------------
  // Event Handlers
  // ---------------------------------------------------------------------------

  const handleAction = (
    action: AdminSupportCaseAction,
  ): void => {
    if (isBusy) {
      return;
    }

    onAction(action);
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-labelledby="support-case-actions-heading"
      className={className}
    >
      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
        {/* ------------------------------------------------------------------ */}
        {/* Section Heading                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex items-center gap-2">
          <Wrench
            className="h-5 w-5 text-slate-500 dark:text-slate-400"
            aria-hidden="true"
          />

          <h2
            id="support-case-actions-heading"
            className="text-base font-semibold text-slate-900 dark:text-slate-100"
          >
            Case actions
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage the support case lifecycle.
        </p>

        {/* ------------------------------------------------------------------ */}
        {/* Available Actions                                                  */}
        {/* ------------------------------------------------------------------ */}

        {visibleActions.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {visibleActions.map((action) => {
              const Icon = action.icon;

              const isCurrentAction =
                pendingAction === action.id;

              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => handleAction(action.id)}
                  disabled={isBusy}
                  aria-busy={isCurrentAction}
                  className={`flex min-w-0 items-start gap-3 rounded-lg border px-3 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${ACTION_STYLES[action.variant]}`}
                >
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />

                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-sm font-semibold">
                      {isCurrentAction
                        ? action.loadingLabel
                        : action.label}
                    </span>

                    <span className="text-xs opacity-80">
                      {action.description}
                    </span>
                  </span>

                  {isCurrentAction ? (
                    <span
                      className="mt-1 h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-r-transparent"
                      aria-label="Processing"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 rounded-lg border border-dashed border-slate-300 px-4 py-6 text-center dark:border-slate-700">
            <Clock
              className="mx-auto h-6 w-6 text-slate-400"
              aria-hidden="true"
            />

            <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              No actions available
            </p>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              There are currently no lifecycle actions available for this case.
            </p>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* Processing Feedback                                                */}
        {/* ------------------------------------------------------------------ */}

        {isProcessing ? (
          <p
            role="status"
            className="mt-3 text-xs text-slate-500 dark:text-slate-400"
          >
            Please wait while the case action is being processed.
          </p>
        ) : null}

        {/* ------------------------------------------------------------------ */}
        {/* Error Feedback                                                     */}
        {/* ------------------------------------------------------------------ */}

        {error ? (
          <p
            role="alert"
            className="mt-3 text-sm text-red-600 dark:text-red-400"
          >
            {error}
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default AdminSupportCaseActions;
