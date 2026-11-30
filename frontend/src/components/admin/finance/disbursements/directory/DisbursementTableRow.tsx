import type { AdminDisbursement } from '@/features/admin/finance/disbursements';


import {
  DisbursementAmount,
  DisbursementDate,
  DisbursementDestination,
  DisbursementPublicId,
  DisbursementStatusBadge,
} from '../shared';

interface DisbursementTableRowProps {
  readonly disbursement: AdminDisbursement;
}

export function DisbursementTableRow({
  disbursement,
}: DisbursementTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-muted/30">
      <td className="px-4 py-4">
        <div className="space-y-1">
          <DisbursementPublicId publicId={disbursement.publicId} />

          <p className="text-xs text-muted-foreground">
            Source: {disbursement.sourceAccountPublicId}
          </p>

          {disbursement.referenceType && (
            <p className="text-xs text-muted-foreground">
              Reference: {disbursement.referenceType}
              {disbursement.referencePublicId
                ? ` / ${disbursement.referencePublicId}`
                : ''}
            </p>
          )}
        </div>
      </td>

      <td className="px-4 py-4">
        <DisbursementDestination destination={disbursement.destination} />
      </td>

      <td className="px-4 py-4 text-right">
        <DisbursementAmount
          amount={disbursement.amount}
          currency={disbursement.currency}
        />
      </td>

      <td className="px-4 py-4">
        <DisbursementStatusBadge status={disbursement.status} />
      </td>

      <td className="px-4 py-4 text-center tabular-nums">
        {disbursement.attempts.length}
      </td>

      <td className="px-4 py-4">
        <DisbursementDate
          value={disbursement.requestedAt}
          includeTime
        />
      </td>
    </tr>
  );
}