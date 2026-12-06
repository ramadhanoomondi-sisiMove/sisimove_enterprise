
import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

interface IdentityDetailLinkProps {
  readonly identityPublicId: string;
  readonly children?: React.ReactNode;
  readonly className?: string;
}

export function IdentityDetailLink({
  identityPublicId,
  children = 'View identity',
  className,
}: IdentityDetailLinkProps) {
  return (
    <Link
      href={ADMIN_ROUTES.IDENTITY(identityPublicId)}
      className={[
        'text-sm',
        'font-medium',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'hover:underline',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Link>
  );
}
