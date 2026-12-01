
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Table Row
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display a single financial disbursement in the directory.
 * - Present disbursement identity, destination, amount and status.
 * - Display execution attempt count and request date.
 * - Provide navigation to the disbursement details page.
 *
 * Architecture:
 * - Receives an already loaded disbursement record.
 * - Uses shared components for consistent data presentation.
 * - Uses ADMIN_ROUTES for canonical route construction.
 * - DisbursementDetailLink owns link rendering only.
 * - Does not fetch data or perform disbursement operations.
 * -----------------------------------------------------------------------------
 */

import type {
  AdminDisbursement,
} from '@/features/admin/finance/disbursements';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  DisbursementAmount,
  DisbursementDate,
  DisbursementDestination,
  DisbursementPublicId,
  DisbursementStatusBadge,
  DisbursementDetailLink,
} from '../shared';

// =============================================================================
// Props
// =============================================================================

export interface DisbursementTableRowProps {
  readonly disbursement: AdminDisbursement;
}

// =============================================================================
// Component
// =============================================================================

export function DisbursementTableRow({
  disbursement,
}: DisbursementTableRowProps) {
  return (
    <tr className="transition-colors hover:bg-muted/30">
      {/* Disbursement Identity */}

      <td className="px-4 py-4">
        <div className="space-y-1">
          <DisbursementPublicId
            publicId={disbursement.publicId}
          />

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

      {/* Destination */}

      <td className="px-4 py-4">
        <DisbursementDestination
          destination={disbursement.destination}
        />
      </td>

      {/* Amount */}

      <td className="px-4 py-4 text-right">
        <DisbursementAmount
          amount={disbursement.amount}
          currency={disbursement.currency}
        />
      </td>

      {/* Status */}

      <td className="px-4 py-4">
        <DisbursementStatusBadge
          status={disbursement.status}
        />
      </td>

      {/* Execution Attempts */}

      <td className="px-4 py-4 text-center tabular-nums">
        {disbursement.attempts.length}
      </td>

      {/* Requested Date */}

      <td className="px-4 py-4">
        <DisbursementDate
          value={disbursement.requestedAt}
          includeTime
        />
      </td>

      {/* Details Navigation */}

      <td className="px-4 py-4 text-right">
        <DisbursementDetailLink
          href={ADMIN_ROUTES.FINANCE_DISBURSEMENT(
            disbursement.publicId,
          )}
        />
      </td>
    </tr>
  );
}
