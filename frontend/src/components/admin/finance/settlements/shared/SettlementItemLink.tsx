
import Link from 'next/link';

import type {
  ReactNode,
} from 'react';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Item Link
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present navigation to a settlement item.
// - Keep the destination controlled by the consuming page.
// - Provide a consistent public-ID fallback label.
//
// Non-responsibilities:
// - No route generation.
// - No data fetching.
// - No internal ID handling.
// -----------------------------------------------------------------------------

export interface SettlementItemLinkProps {
  readonly href: string;
  readonly publicId: string;
  readonly children?: ReactNode;
  readonly className?: string;
}

export function SettlementItemLink({
  href,
  publicId,
  children,
  className,
}: SettlementItemLinkProps) {
  return (
    <Link
      href={href}
      className={[
        'font-mono',
        'text-sm',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'hover:underline',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children ?? publicId}
    </Link>
  );
}
