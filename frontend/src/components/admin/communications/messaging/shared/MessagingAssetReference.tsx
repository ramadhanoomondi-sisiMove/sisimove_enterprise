import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';
import { MessagingPublicId } from './MessagingPublicId';

export interface MessagingAssetReferenceProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  assetPublicId: string;
  fileName?: string | null;
  mimeType?: string | null;
  href?: string | null;
  showPublicId?: boolean;
}

export function MessagingAssetReference({
  assetPublicId,
  fileName,
  mimeType,
  href,
  showPublicId = false,
  className,
  ...props
}: MessagingAssetReferenceProps) {
  const name = fileName?.trim() || 'Attached file';
  const resolvedHref = href?.trim();

  return (
    <div
      className={cn(
        'flex min-w-0 items-center gap-3 rounded-[var(--radius-md)]',
        'border border-[var(--border)] bg-[var(--surface)] p-3',
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--background-muted)] text-[var(--foreground-secondary)]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6M8 13h8M8 17h8" />
        </svg>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {resolvedHref ? (
          <a
            href={resolvedHref}
            target="_blank"
            rel="noreferrer"
            className="truncate text-sm font-medium text-[var(--brand)] hover:underline"
          >
            {name}
          </a>
        ) : (
          <span className="truncate text-sm font-medium text-[var(--foreground)]">
            {name}
          </span>
        )}

        {mimeType && (
          <span className="truncate text-xs text-[var(--foreground-muted)]">
            {mimeType}
          </span>
        )}

        {showPublicId && (
          <MessagingPublicId publicId={assetPublicId} />
        )}
      </div>
    </div>
  );
}