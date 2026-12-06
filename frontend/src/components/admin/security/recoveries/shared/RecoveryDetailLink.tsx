
import Link from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

/* -----------------------------------------------------------------------------
 * Recovery Detail Link
 * -----------------------------------------------------------------------------
 *
 * Provides navigation to an individual recovery record.
 *
 * Uses the canonical admin route contract.
 *
 * Security:
 * - Uses recoveryPublicId, never a database ID.
 * - A public ID is a resource reference, not an authorization credential.
 * - Access control remains enforced by the backend.
 *
 * -------------------------------------------------------------------------- */

export interface RecoveryDetailLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'children'> {
  readonly recoveryPublicId: string;
  readonly children?: ReactNode;
}

/* -----------------------------------------------------------------------------
 * Component
 * -------------------------------------------------------------------------- */

export function RecoveryDetailLink({
  recoveryPublicId,
  children = 'View recovery',
  className,
  ...props
}: RecoveryDetailLinkProps) {
  const href = ADMIN_ROUTES.RECOVERY(recoveryPublicId);

  return (
    <Link
      href={href}
      className={[
        'inline-flex items-center gap-1.5',
        'text-sm font-medium',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'focus-visible:outline-none',
        'focus-visible:ring-2',
        'focus-visible:ring-[var(--brand)]',
        'focus-visible:ring-offset-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      <span>{children}</span>

      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="h-4 w-4 shrink-0"
      >
        <path
          d="M7.5 4.5L13 10L7.5 15.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
