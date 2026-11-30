
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Public ID
 * -----------------------------------------------------------------------------
 *
 * Presents the public identity of a financial disbursement.
 *
 * Internal database identities are never displayed.
 * -----------------------------------------------------------------------------
 */

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Component
// =============================================================================

export interface DisbursementPublicIdProps {
  readonly publicId: string;
  readonly className?: string;
}

export function DisbursementPublicId({
  publicId,
  className,
}: DisbursementPublicIdProps) {
  return (
    <span
      title={publicId}
      className={cn(
        'font-mono',
        'text-sm',
        'text-[var(--foreground-secondary)]',
        'break-all',
        className,
      )}
    >
      {publicId}
    </span>
  );
}
