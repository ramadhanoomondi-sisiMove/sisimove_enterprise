import type { AdminDisbursement } from '@/features/admin/finance/disbursements';

import { DisbursementTableRow } from './DisbursementTableRow';

interface DisbursementTableProps {
  readonly disbursements: readonly AdminDisbursement[];
  readonly isFetching?: boolean;
}

export function DisbursementTable({
  disbursements,
  isFetching = false,
}: DisbursementTableProps) {
  return (
    <div
      className={`overflow-x-auto rounded-lg border transition-opacity ${
        isFetching ? 'opacity-60' : 'opacity-100'
      }`}
      aria-busy={isFetching}
    >
      <table className="w-full min-w-[900px] border-collapse text-left text-sm">
        <thead className="bg-muted/50">
          <tr className="border-b">
            <th className="px-4 py-3 font-medium">Disbursement</th>
            <th className="px-4 py-3 font-medium">Destination</th>
            <th className="px-4 py-3 text-right font-medium">Amount</th>
            <th className="px-4 py-3 font-medium">Status</th>
            <th className="px-4 py-3 text-center font-medium">Attempts</th>
            <th className="px-4 py-3 font-medium">Requested</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {disbursements.map((disbursement) => (
            <DisbursementTableRow
              key={disbursement.publicId}
              disbursement={disbursement}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}