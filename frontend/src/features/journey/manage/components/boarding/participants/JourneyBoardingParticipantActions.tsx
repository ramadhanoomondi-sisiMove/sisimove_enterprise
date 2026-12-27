
// -----------------------------------------------------------------------------
// sisiMove — Journey Boarding Participant Actions
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - expose participant-level boarding actions;
// - display only actions supplied by the parent;
// - keep API calls and dialog management outside this component.
//
// -----------------------------------------------------------------------------

import type {
  HTMLAttributes,
} from 'react';

import type {
  ProviderJourneyBoardingParticipant,
} from '../../../models/provider-journey-boarding-participant.model';

// =============================================================================
// Props
// =============================================================================

export interface JourneyBoardingParticipantActionsProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  readonly participant: ProviderJourneyBoardingParticipant;

  readonly onBoard?: (
    participant: ProviderJourneyBoardingParticipant,
  ) => void;

  readonly onMarkNoShow?: (
    participant: ProviderJourneyBoardingParticipant,
  ) => void;

  readonly onWithdraw?: (
    participant: ProviderJourneyBoardingParticipant,
  ) => void;

  readonly onRemove?: (
    participant: ProviderJourneyBoardingParticipant,
  ) => void;

  readonly disabled?: boolean;
}

// =============================================================================
// Action Button
// =============================================================================

interface ActionButtonProps {
  readonly label: string;
  readonly onClick: () => void;
  readonly disabled: boolean;
  readonly destructive?: boolean;
}

function ActionButton({
  label,
  onClick,
  disabled,
  destructive = false,
}: ActionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={[
        'inline-flex min-h-9 items-center justify-center rounded-lg border px-3 py-2',
        'text-xs font-medium transition-colors',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2',
        'disabled:pointer-events-none disabled:opacity-50',
        destructive
          ? 'border-red-500/30 text-red-600 hover:bg-red-500/10 dark:text-red-400'
          : 'border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--muted)]',
      ].join(' ')}
    >
      {label}
    </button>
  );
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingParticipantActions({
  participant,
  onBoard,
  onMarkNoShow,
  onWithdraw,
  onRemove,
  disabled = false,
  className,
  ...containerProps
}: JourneyBoardingParticipantActionsProps) {
  const actions = [
    onBoard && {
      key: 'board',
      label: 'Confirm boarding',
      onClick: () => onBoard(participant),
    },
    onMarkNoShow && {
      key: 'no-show',
      label: 'Mark no-show',
      onClick: () => onMarkNoShow(participant),
      destructive: true,
    },
    onWithdraw && {
      key: 'withdraw',
      label: 'Withdraw',
      onClick: () => onWithdraw(participant),
      destructive: true,
    },
    onRemove && {
      key: 'remove',
      label: 'Remove',
      onClick: () => onRemove(participant),
      destructive: true,
    },
  ].filter(
    (action): action is NonNullable<typeof action> => Boolean(action),
  );

  if (actions.length === 0) {
    return null;
  }

  return (
    <div
      {...containerProps}
      className={[
        'flex flex-wrap items-center gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label="Participant actions"
    >
      {actions.map((action) => (
        <ActionButton
          key={action.key}
          label={action.label}
          onClick={action.onClick}
          disabled={disabled}
          destructive={'destructive' in action && action.destructive}
        />
      ))}
    </div>
  );
}

export default JourneyBoardingParticipantActions;
