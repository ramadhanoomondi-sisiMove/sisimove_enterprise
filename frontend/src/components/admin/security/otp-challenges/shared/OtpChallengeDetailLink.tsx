
import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

export interface OtpChallengeDetailLinkProps {
  readonly publicId: string;
  readonly className?: string;
}

export function OtpChallengeDetailLink({
  publicId,
  className,
}: OtpChallengeDetailLinkProps) {
  return (
    <Link
      href={ADMIN_ROUTES.OTP_CHALLENGE(publicId)}
      className={[
        'inline-flex items-center gap-1.5 text-sm font-medium',
        'text-[var(--brand)] transition-colors',
        'hover:underline focus-visible:outline-2',
        'focus-visible:outline-offset-2 focus-visible:outline-[var(--brand)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-label={`View OTP challenge ${publicId}`}
    >
      View details

      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path
          d="M7 4h9v9M16 4 8 12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
