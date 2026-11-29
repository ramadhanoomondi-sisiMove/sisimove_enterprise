
import {
  SettlementOperationConfirmation,
} from './SettlementOperationConfirmation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Complete Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm the request to complete a settlement.
//
// Architecture:
// - Parent supplies the operation callback.
// - Backend aggregate validates completion invariants.
// -----------------------------------------------------------------------------

export interface SettlementCompleteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly settlementPublicId: string;
  readonly onConfirm: () => Promise<void>;
}

export function SettlementCompleteDialog({
  open,
  onOpenChange,
  settlementPublicId,
  onConfirm,
}: SettlementCompleteDialogProps) {
  return (
    <SettlementOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Complete settlement"
      description="Are you sure you want to complete this settlement?"
      confirmLabel="Complete settlement"
      onConfirm={onConfirm}
    >
      <p className="break-all font-mono text-xs text-[var(--foreground-secondary)]">
        {settlementPublicId}
      </p>

      <p className="text-sm text-[var(--foreground-muted)]">
        The backend will verify that all required settlement
        conditions have been satisfied.
      </p>
    </SettlementOperationConfirmation>
  );
}
