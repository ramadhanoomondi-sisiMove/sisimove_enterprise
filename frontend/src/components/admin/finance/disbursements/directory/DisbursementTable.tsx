
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Table
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the financial disbursement directory.
 * - Render the table header and disbursement rows.
 * - Communicate background fetching through visual feedback.
 *
 * Architecture:
 * - Receives already loaded disbursement records.
 * - Delegates individual row rendering to DisbursementTableRow.
 * - Does not fetch data or manage pagination.
 * - Does not perform disbursement operations.
 * -----------------------------------------------------------------------------
 */

import type {
  AdminDisbursement,
} from '@/features/admin/finance/disbursements';

import {
  DisbursementTableRow,
} from './DisbursementTableRow';

// =============================================================================
// Props
// =============================================================================

export interface DisbursementTableProps {
  readonly disbursements: readonly AdminDisbursement[];
  readonly isFetching?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function DisbursementTable({
  disbursements,
  isFetching = false,
}: DisbursementTableProps) {
  return (
    <div
      className={[
        'overflow-x-auto',
        'rounded-lg',
        'border',
        'transition-opacity',
        isFetching ? 'opacity-60' : 'opacity-100',
      ].join(' ')}
      aria-busy={isFetching}
    >
      <table className="w-full min-w-[1050px] border-collapse text-left text-sm">
        <thead className="bg-muted/50">
          <tr className="border-b">
            <th
              scope="col"
              className="px-4 py-3 font-medium"
            >
              Disbursement
            </th>

            <th
              scope="col"
              className="px-4 py-3 font-medium"
            >
              Destination
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-right font-medium"
            >
              Amount
            </th>

            <th
              scope="col"
              className="px-4 py-3 font-medium"
            >
              Status
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-center font-medium"
            >
              Attempts
            </th>

            <th
              scope="col"
              className="px-4 py-3 font-medium"
            >
              Requested
            </th>

            <th
              scope="col"
              className="px-4 py-3 text-right font-medium"
            >
              Actions
            </th>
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
