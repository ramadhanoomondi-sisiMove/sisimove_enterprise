
import type {
  AdminSettlementAllocation,
} from '@/features/admin/finance/settlements';

import {
  SettlementAllocationTypeBadge,
  SettlementAmount,
  SettlementDate,
  SettlementPublicId,
} from '../shared';

import {
  SettlementAllocationTransactionLink,
} from './SettlementAllocationTransactionLink';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Allocation Table Row
// -----------------------------------------------------------------------------

export interface SettlementAllocationTableRowProps {
  readonly allocation: AdminSettlementAllocation;
}

export function SettlementAllocationTableRow({
  allocation,
}: SettlementAllocationTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-[var(--surface-secondary)]">
      <td className="px-4 py-3">
        <SettlementPublicId value={allocation.publicId} />
      </td>

      <td className="px-4 py-3">
        <SettlementAllocationTypeBadge type={allocation.type} />
      </td>

      <td className="px-4 py-3">
        <SettlementAmount
          amount={allocation.amount}
          currency={allocation.currency}
        />
      </td>

      <td className="px-4 py-3">
        <SettlementAllocationTransactionLink
          transactionPublicId={allocation.transactionPublicId}
        />
      </td>

      <td className="px-4 py-3">
        <SettlementDate value={allocation.createdAt} includeTime />
      </td>
    </tr>
  );
}
