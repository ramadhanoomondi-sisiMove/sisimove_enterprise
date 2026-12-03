
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Detail Link
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Navigate to a Session detail page.
// - Use Next.js client-side navigation.
// - Construct the Sessions detail route from the Session public ID.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

export interface SessionDetailLinkProps {
  readonly publicId: string;
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export function SessionDetailLink({
  publicId,
  children,
  className,
}: SessionDetailLinkProps) {
  const href =
    `/admin/security/sessions/${encodeURIComponent(publicId)}`;

  return (
    <Link
      href={href}
      title={`View Session ${publicId}`}
      className={[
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
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children ?? 'View session'}
    </Link>
  );
}

export default SessionDetailLink;
