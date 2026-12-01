
/**
 * -----------------------------------------------------------------------------
 * sisiMove Admin — Disbursement Detail Link
 * -----------------------------------------------------------------------------
 *
 * Provides navigation to a financial disbursement detail page.
 *
 * Architecture:
 * - Next.js Link owns navigation.
 * - The caller supplies the destination route.
 * - This component does not construct route paths.
 * - The caller controls the link content.
 * -----------------------------------------------------------------------------
 */

import Link from 'next/link';

import type { LinkProps } from 'next/link';
import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Props
// =============================================================================

export interface DisbursementDetailLinkProps {
  readonly href: LinkProps['href'];
  readonly children?: ReactNode;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function DisbursementDetailLink({
  href,
  children = 'View details',
  className,
}: DisbursementDetailLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex',
        'items-center',
        'gap-1.5',
        'text-sm',
        'font-medium',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-2',
        className,
      )}
    >
      {children}
    </Link>
  );
}
