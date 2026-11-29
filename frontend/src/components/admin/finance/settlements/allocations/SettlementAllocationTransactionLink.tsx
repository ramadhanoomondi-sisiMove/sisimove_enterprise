
import Link from 'next/link';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Allocation Transaction Link
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display the public ID of the linked financial transaction.
// - Render a navigation link only when the caller supplies a known destination.
//
// Architecture:
// - Does not construct transaction routes.
// - Does not assume a transaction route exists.
// - Does not expose internal transaction identifiers.
// -----------------------------------------------------------------------------

export interface SettlementAllocationTransactionLinkProps {
  readonly transactionPublicId?: string;
  readonly href?: string;
  readonly className?: string;
}

export function SettlementAllocationTransactionLink({
  transactionPublicId,
  href,
  className,
}: SettlementAllocationTransactionLinkProps) {
  if (!transactionPublicId) {
    return (
      <span className="text-sm text-[var(--foreground-muted)]">
        No transaction
      </span>
    );
  }

  const content = (
    <code
      className={[
        'break-all font-mono text-xs',
        className,
      ].filter(Boolean).join(' ')}
    >
      {transactionPublicId}
    </code>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      className="text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)] hover:underline focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-2"
    >
      {content}
    </Link>
  );
}
