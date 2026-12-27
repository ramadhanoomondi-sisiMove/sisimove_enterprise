
'use client';

// -----------------------------------------------------------------------------
// Path:
// src/features/provider/journey-management/components/boarding/operations/JourneyBoardingOperations.tsx
//
// sisiMove — Journey Boarding Operations
//
// Responsibilities:
// - coordinate the individual Boarding operation dialogs;
// - manage the active dialog and selected participant;
// - expose boarding and participant operation controls;
// - delegate all mutations to the parent;
// - remain independent of API and permission implementations.
// -----------------------------------------------------------------------------

import { useCallback, useState } from 'react';

import { Button } from '@/components/ui';

import type {
  ProviderJourneyBoardingParticipant,
} from '../../../models/provider-journey-boarding-participant.model';

import { JourneyOpenBoardingDialog } from './JourneyOpenBoardingDialog';
import { JourneyBoardProviderDialog } from './JourneyBoardProviderDialog';
import { JourneyBoardPassengerDialog } from './JourneyBoardPassengerDialog';
import { JourneyMarkNoShowDialog } from './JourneyMarkNoShowDialog';
import { JourneyWithdrawParticipantDialog } from './JourneyWithdrawParticipantDialog';
import { JourneyRemoveParticipantDialog } from './JourneyRemoveParticipantDialog';
import { JourneyStartDialog } from './JourneyStartDialog';
import { JourneyCancelBoardingDialog } from './JourneyCancelBoardingDialog';

// =============================================================================
// Types
// =============================================================================

export type JourneyBoardingOperation =
  | 'open'
  | 'board-provider'
  | 'board-passenger'
  | 'mark-no-show'
  | 'withdraw-participant'
  | 'remove-participant'
  | 'start'
  | 'cancel';

export interface JourneyBoardingOperationsProps {
  readonly participants: readonly ProviderJourneyBoardingParticipant[];

  readonly boardedParticipantsCount: number;
  readonly expectedParticipantsCount: number;

  readonly onOpenBoarding: () => void | Promise<void>;
  readonly onBoardProvider: () => void | Promise<void>;
  readonly onBoardPassenger: (
    participantPublicId: string,
  ) => void | Promise<void>;
  readonly onMarkNoShow: (
    participantPublicId: string,
  ) => void | Promise<void>;
  readonly onWithdrawParticipant: (
    participantPublicId: string,
  ) => void | Promise<void>;
  readonly onRemoveParticipant: (
    participantPublicId: string,
  ) => void | Promise<void>;
  readonly onStartJourney: () => void | Promise<void>;
  readonly onCancelBoarding: (
    reason?: string,
  ) => void | Promise<void>;

  readonly isSubmitting?: boolean;
  readonly submittingOperation?: JourneyBoardingOperation | null;
  readonly error?: string | null;
  readonly operationErrors?: Partial<
    Record<JourneyBoardingOperation, string | null>
  >;

  readonly disabled?: boolean;
  readonly requireCancellationReason?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function JourneyBoardingOperations({
  participants,
  boardedParticipantsCount,
  expectedParticipantsCount,
  onOpenBoarding,
  onBoardProvider,
  onBoardPassenger,
  onMarkNoShow,
  onWithdrawParticipant,
  onRemoveParticipant,
  onStartJourney,
  onCancelBoarding,
  isSubmitting = false,
  submittingOperation = null,
  error = null,
  operationErrors,
  disabled = false,
  requireCancellationReason = false,
}: JourneyBoardingOperationsProps) {
  // ---------------------------------------------------------------------------
  // Dialog State
  // ---------------------------------------------------------------------------

  const [activeDialog, setActiveDialog] =
    useState<JourneyBoardingOperation | null>(null);

  const [selectedParticipant, setSelectedParticipant] =
    useState<ProviderJourneyBoardingParticipant | null>(null);

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  const closeDialog = useCallback(() => {
    if (isSubmitting) {
      return;
    }

    setActiveDialog(null);
    setSelectedParticipant(null);
  }, [isSubmitting]);

  const openDialog = useCallback(
    (
      dialog: JourneyBoardingOperation,
      participant?: ProviderJourneyBoardingParticipant,
    ) => {
      if (disabled || isSubmitting) {
        return;
      }

      setSelectedParticipant(participant ?? null);
      setActiveDialog(dialog);
    },
    [disabled, isSubmitting],
  );

  const getOperationError = (
    operation: JourneyBoardingOperation,
  ): string | null => {
    return operationErrors?.[operation] ?? error;
  };

  const isOperationSubmitting = (
    operation: JourneyBoardingOperation,
  ): boolean => {
    if (submittingOperation !== null) {
      return submittingOperation === operation;
    }

    return isSubmitting;
  };

  const getParticipantLabel = (
    participant: ProviderJourneyBoardingParticipant,
  ): string => {
    return participant.memberPublicId;
  };

  // ---------------------------------------------------------------------------
  // Operation Handlers
  // ---------------------------------------------------------------------------

  const executeOperation = async (
    operation: JourneyBoardingOperation,
    callback: () => void | Promise<void>,
  ) => {
    if (isSubmitting || disabled) {
      return;
    }

    await callback();

    // The dialog remains open when the callback rejects.
    // The parent is responsible for exposing the resulting error.
    setActiveDialog(null);
    setSelectedParticipant(null);
  };

  const handleBoardPassenger = async () => {
    if (!selectedParticipant) {
      return;
    }

    await executeOperation('board-passenger', () =>
      onBoardPassenger(selectedParticipant.publicId),
    );
  };

  const handleMarkNoShow = async () => {
    if (!selectedParticipant) {
      return;
    }

    await executeOperation('mark-no-show', () =>
      onMarkNoShow(selectedParticipant.publicId),
    );
  };

  const handleWithdrawParticipant = async () => {
    if (!selectedParticipant) {
      return;
    }

    await executeOperation('withdraw-participant', () =>
      onWithdrawParticipant(selectedParticipant.publicId),
    );
  };

  const handleRemoveParticipant = async () => {
    if (!selectedParticipant) {
      return;
    }

    await executeOperation('remove-participant', () =>
      onRemoveParticipant(selectedParticipant.publicId),
    );
  };

  const handleCancelBoarding = async (reason?: string) => {
    await executeOperation('cancel', () =>
      onCancelBoarding(reason),
    );
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Journey boarding operations"
      className="space-y-6"
    >
      {/* ------------------------------------------------------------------- */}
      {/* Journey-Level Operations */}
      {/* ------------------------------------------------------------------- */}

      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          Boarding operations
        </h3>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="primary"
            onClick={() => openDialog('open')}
            disabled={disabled || isSubmitting}
          >
            Open Boarding
          </Button>

          <Button
            variant="outline"
            onClick={() => openDialog('board-provider')}
            disabled={disabled || isSubmitting}
          >
            Board Provider
          </Button>

          <Button
            variant="outline"
            onClick={() => openDialog('start')}
            disabled={disabled || isSubmitting}
          >
            Start Journey
          </Button>

          <Button
            variant="outline"
            onClick={() => openDialog('cancel')}
            disabled={disabled || isSubmitting}
          >
            Cancel Boarding
          </Button>
        </div>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Participant Operations */}
      {/* ------------------------------------------------------------------- */}

      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-[var(--foreground)]">
            Participant operations
          </h3>

          <p className="text-xs text-[var(--foreground-muted)]">
            {participants.length} participants
          </p>
        </div>

        {participants.length === 0 ? (
          <p className="rounded-lg border border-[var(--border)] bg-[var(--background-muted)] p-4 text-sm text-[var(--foreground-muted)]">
            There are no participants available for boarding operations.
          </p>
        ) : (
          <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)]">
            {participants.map((participant) => (
              <div
                key={participant.publicId}
                className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="break-all text-sm font-medium text-[var(--foreground)]">
                    {getParticipantLabel(participant)}
                  </p>

                  <p className="mt-1 text-xs text-[var(--foreground-muted)]">
                    {participant.role} · {participant.status}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openDialog('board-passenger', participant)
                    }
                    disabled={
                      disabled ||
                      isSubmitting ||
                      participant.status !== 'EXPECTED'
                    }
                  >
                    Board
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openDialog('mark-no-show', participant)
                    }
                    disabled={
                      disabled ||
                      isSubmitting ||
                      participant.status !== 'EXPECTED'
                    }
                  >
                    No-show
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openDialog('withdraw-participant', participant)
                    }
                    disabled={
                      disabled ||
                      isSubmitting ||
                      participant.status !== 'EXPECTED'
                    }
                  >
                    Withdraw
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      openDialog('remove-participant', participant)
                    }
                    disabled={disabled || isSubmitting}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Open Boarding */}
      {/* ------------------------------------------------------------------- */}

      <JourneyOpenBoardingDialog
        open={activeDialog === 'open'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('open')
        }
        onConfirm={() =>
          executeOperation('open', onOpenBoarding)
        }
        isSubmitting={isOperationSubmitting('open')}
        error={getOperationError('open')}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Provider Boarding */}
      {/* ------------------------------------------------------------------- */}

      <JourneyBoardProviderDialog
        open={activeDialog === 'board-provider'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('board-provider')
        }
        onConfirm={() =>
          executeOperation('board-provider', onBoardProvider)
        }
        isSubmitting={isOperationSubmitting('board-provider')}
        error={getOperationError('board-provider')}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Passenger Boarding */}
      {/* ------------------------------------------------------------------- */}

      <JourneyBoardPassengerDialog
        open={activeDialog === 'board-passenger'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('board-passenger')
        }
        onConfirm={handleBoardPassenger}
        participantPublicId={selectedParticipant?.publicId ?? ''}
        participantLabel={
          selectedParticipant
            ? getParticipantLabel(selectedParticipant)
            : undefined
        }
        isSubmitting={isOperationSubmitting('board-passenger')}
        error={getOperationError('board-passenger')}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Mark No-Show */}
      {/* ------------------------------------------------------------------- */}

      <JourneyMarkNoShowDialog
        open={activeDialog === 'mark-no-show'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('mark-no-show')
        }
        onConfirm={handleMarkNoShow}
        participantPublicId={selectedParticipant?.publicId ?? ''}
        participantLabel={
          selectedParticipant
            ? getParticipantLabel(selectedParticipant)
            : undefined
        }
        isSubmitting={isOperationSubmitting('mark-no-show')}
        error={getOperationError('mark-no-show')}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Withdraw Participant */}
      {/* ------------------------------------------------------------------- */}

      <JourneyWithdrawParticipantDialog
        open={activeDialog === 'withdraw-participant'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('withdraw-participant')
        }
        onConfirm={handleWithdrawParticipant}
        participantPublicId={selectedParticipant?.publicId ?? ''}
        participantLabel={
          selectedParticipant
            ? getParticipantLabel(selectedParticipant)
            : undefined
        }
        isSubmitting={isOperationSubmitting('withdraw-participant')}
        error={getOperationError('withdraw-participant')}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Remove Participant */}
      {/* ------------------------------------------------------------------- */}

      <JourneyRemoveParticipantDialog
        open={activeDialog === 'remove-participant'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('remove-participant')
        }
        onConfirm={handleRemoveParticipant}
        participantPublicId={selectedParticipant?.publicId ?? ''}
        participantLabel={
          selectedParticipant
            ? getParticipantLabel(selectedParticipant)
            : undefined
        }
        isSubmitting={isOperationSubmitting('remove-participant')}
        error={getOperationError('remove-participant')}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Start Journey */}
      {/* ------------------------------------------------------------------- */}

      <JourneyStartDialog
        open={activeDialog === 'start'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('start')
        }
        onConfirm={() =>
          executeOperation('start', onStartJourney)
        }
        isSubmitting={isOperationSubmitting('start')}
        error={getOperationError('start')}
        boardedParticipantsCount={boardedParticipantsCount}
        expectedParticipantsCount={expectedParticipantsCount}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Cancel Boarding */}
      {/* ------------------------------------------------------------------- */}

      <JourneyCancelBoardingDialog
        open={activeDialog === 'cancel'}
        onOpenChange={(open) =>
          !open ? closeDialog() : setActiveDialog('cancel')
        }
        onConfirm={handleCancelBoarding}
        isSubmitting={isOperationSubmitting('cancel')}
        error={getOperationError('cancel')}
        requireReason={requireCancellationReason}
      />
    </section>
  );
}

export default JourneyBoardingOperations;
