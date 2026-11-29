
import {
  SettlementOperationConfirmation,
} from './SettlementOperationConfirmation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Process Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm the request to begin settlement processing.
//
// Architecture:
// - Parent supplies the operation callback.
// - Backend aggregate validates the lifecycle transition.
// -----------------------------------------------------------------------------

export interface SettlementProcessDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly settlementPublicId: string;
  readonly onConfirm: () => Promise<void>;
}

export function SettlementProcessDialog({
  open,
  onOpenChange,
  settlementPublicId,
  onConfirm,
}: SettlementProcessDialogProps) {
  return (
    <SettlementOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Process settlement"
      description="Begin processing this financial settlement?"
      confirmLabel="Start processing"
      onConfirm={onConfirm}
    >
      <p className="break-all font-mono text-xs text-[var(--foreground-secondary)]">
        {settlementPublicId}
      </p>

      <p className="text-sm text-[var(--foreground-muted)]">
        The backend will validate whether this settlement can enter
        processing.
      </p>
    </SettlementOperationConfirmation>
  );
}
