
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Identity Link
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Link an Authentication to its associated Identity.
// - Display the Identity public identifier.
// - Leave destination construction to the consuming feature.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

import { AuthenticationPublicId } from './AuthenticationPublicId';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationIdentityLinkProps {
  readonly identityPublicId: string;
  readonly href: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationIdentityLink({
  identityPublicId,
  href,
  className,
}: AuthenticationIdentityLinkProps) {
  return (
    <Link
      href={href}
      aria-label={`View Identity ${identityPublicId}`}
      className={cn(
        'inline-flex',
        'max-w-full',
        'items-center',
        'rounded-sm',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'hover:underline',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-2',
        className,
      )}
    >
      <AuthenticationPublicId
        publicId={identityPublicId}
        className="text-current"
      />
    </Link>
  );
}
