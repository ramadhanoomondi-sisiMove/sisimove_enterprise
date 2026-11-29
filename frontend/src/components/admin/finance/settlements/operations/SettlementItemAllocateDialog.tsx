
import {
  SettlementOperationConfirmation,
} from './SettlementOperationConfirmation';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Allocate Dialog
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Confirm allocation of a settlement item.
// - Explain the scope of the current allocation operation.
//
// Architecture:
// - Allocation request carries correlation metadata only.
// - Does not collect an amount, account or transaction.
// - Allocation does not itself move financial funds.
// - Backend aggregate validates the item lifecycle transition.
// -----------------------------------------------------------------------------

export interface SettlementItemAllocateDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly settlementPublicId: string;
  readonly itemPublicId: string;
  readonly onConfirm: () => Promise<void>;
}

export function SettlementItemAllocateDialog({
  open,
  onOpenChange,
  settlementPublicId,
  itemPublicId,
  onConfirm,
}: SettlementItemAllocateDialogProps) {
  return (
    <SettlementOperationConfirmation
      open={open}
      onOpenChange={onOpenChange}
      title="Allocate settlement item"
      description="Confirm allocation of this settlement item."
      confirmLabel="Allocate item"
      onConfirm={onConfirm}
    >
      <dl className="space-y-3">
        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Settlement
          </dt>
          <dd className="mt-1 break-all font-mono text-xs text-[var(--foreground-secondary)]">
            {settlementPublicId}
          </dd>
        </div>

        <div>
          <dt className="text-xs text-[var(--foreground-muted)]">
            Settlement item
          </dt>
          <dd className="mt-1 break-all font-mono text-xs text-[var(--foreground-secondary)]">
            {itemPublicId}
          </dd>
        </div>
      </dl>

      <p className="text-sm text-[var(--foreground-muted)]">
        This operation changes the settlement item lifecycle state.
        It does not itself transfer funds or update account balances.
      </p>
    </SettlementOperationConfirmation>
  );
}
