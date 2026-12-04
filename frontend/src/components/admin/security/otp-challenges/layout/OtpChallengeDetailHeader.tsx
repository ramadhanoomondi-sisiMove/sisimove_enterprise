
import Link from 'next/link';
import type { ReactNode } from 'react';

import { OtpChallengePublicId } from '../shared/OtpChallengePublicId';

import { cn } from '@/foundation/utils/cn';

export interface OtpChallengeDetailHeaderProps {
  readonly publicId?: string;
  readonly title?: string;
  readonly description?: string;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly actions?: ReactNode;
  readonly className?: string;
}

export function OtpChallengeDetailHeader({
  publicId,
  title = 'OTP Challenge Details',
  description = 'Review the challenge information and verification status.',
  backHref = '/admin/security/otp-challenges',
  backLabel = 'Back to OTP challenges',
  actions,
  className,
}: OtpChallengeDetailHeaderProps) {
  return (
    <header className={cn('space-y-4', className)}>
      <Link
        href={backHref}
        className={cn(
          'inline-flex items-center gap-2',
          'text-sm font-medium text-[var(--foreground-secondary)]',
          'transition-colors hover:text-[var(--brand)]',
          'focus-visible:outline-2',
          'focus-visible:outline-[var(--brand)]',
          'focus-visible:outline-offset-2',
        )}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-4 w-4"
        >
          <path
            d="M12.5 4.5 7 10l5.5 5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {backLabel}
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="max-w-2xl text-sm leading-6 text-[var(--foreground-muted)]">
              {description}
            </p>
          )}

          {publicId && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-medium text-[var(--foreground-muted)]">
                Challenge reference
              </span>

              <OtpChallengePublicId publicId={publicId} />
            </div>
          )}
        </div>

        {actions && (
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>
    </header>
  );
}
