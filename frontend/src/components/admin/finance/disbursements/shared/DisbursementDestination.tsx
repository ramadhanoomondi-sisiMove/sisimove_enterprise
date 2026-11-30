
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Destination
 * -----------------------------------------------------------------------------
 *
 * Presents the immutable destination snapshot belonging to a disbursement.
 *
 * Responsibilities:
 * - display the destination type;
 * - display the destination value;
 * - delegate destination type presentation to its badge component.
 *
 * No saved-destination lookup or destination mutation is performed.
 * -----------------------------------------------------------------------------
 */

import { cn } from '@/foundation/utils/cn';

import { DisbursementDestinationTypeBadge } from './DisbursementDestinationTypeBadge';

import type { AdminDisbursementDestination } from '@/features/admin/finance/disbursements';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementDestinationProps {
  readonly destination: AdminDisbursementDestination;
  readonly className?: string;
}

export function DisbursementDestination({
  destination,
  className,
}: DisbursementDestinationProps) {
  return (
    <div
      className={cn(
        'flex',
        'min-w-0',
        'flex-col',
        'items-start',
        'gap-2',
        className,
      )}
    >
      <DisbursementDestinationTypeBadge
        type={destination.type}
      />

      <span
        className={cn(
          'max-w-full',
          'break-all',
          'text-sm',
          'text-[var(--foreground)]',
        )}
      >
        {destination.value}
      </span>
    </div>
  );
}
