
import type { ReactNode } from 'react';
import Link from 'next/link';

import { ADMIN_ROUTES } from '@/foundation/routing/admin-routes';

interface IdentityDetailHeaderProps {
  readonly title: string;
  readonly description?: string;
  readonly eyebrow?: string;
  readonly backHref?: string;
  readonly backLabel?: string;
  readonly actions?: ReactNode;
  readonly metadata?: ReactNode;
}

export function IdentityDetailHeader({
  title,
  description,
  eyebrow = 'Identity Details',
  backHref = ADMIN_ROUTES.IDENTITIES,
  backLabel = 'Back to identities',
  actions,
  metadata,
}: IdentityDetailHeaderProps) {
  return (
    <header className="flex flex-col gap-5">
      <Link
        href={backHref}
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-[var(--foreground-muted)] transition-colors hover:text-[var(--brand)]"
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
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--brand)]">
              {eyebrow}
            </p>
          )}

          <h1 className="break-words text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--foreground-secondary)]">
              {description}
            </p>
          )}

          {metadata && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {metadata}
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

export default IdentityDetailHeader;
