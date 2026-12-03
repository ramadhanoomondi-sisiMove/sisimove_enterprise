
// -----------------------------------------------------------------------------
// sisiMove Admin — Authentication Detail Link
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Navigate to an Authentication detail surface.
// - Display a consistent link label.
// - Leave route construction to the consuming feature.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface AuthenticationDetailLinkProps {
  readonly href: string;
  readonly publicId?: string;
  readonly label?: string;
  readonly className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AuthenticationDetailLink({
  href,
  publicId,
  label = 'View Authentication',
  className,
}: AuthenticationDetailLinkProps) {
  return (
    <Link
      href={href}
      aria-label={
        publicId
          ? `View Authentication ${publicId}`
          : label
      }
      className={cn(
        'inline-flex',
        'items-center',
        'gap-1.5',
        'text-sm',
        'font-medium',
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
      <span>{label}</span>

      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-4 w-4 shrink-0"
      >
        <path
          d="M4 10h12m-5-5 5 5-5 5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
