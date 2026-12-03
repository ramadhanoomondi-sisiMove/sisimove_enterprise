
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Identity Link
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Link a Session to its associated Identity.
// - Use Next.js client-side navigation.
// - Keep Identity route construction outside this component.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

export interface SessionIdentityLinkProps {
  readonly identityPublicId: string;
  readonly href: string;
  readonly className?: string;
}

export function SessionIdentityLink({
  identityPublicId,
  href,
  className,
}: SessionIdentityLinkProps) {
  return (
    <Link
      href={href}
      title={`View Identity ${identityPublicId}`}
      className={[
        'font-mono',
        'text-xs',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'hover:underline',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {identityPublicId}
    </Link>
  );
}

export default SessionIdentityLink;
