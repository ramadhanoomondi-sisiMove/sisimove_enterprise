
import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface JourneyMessageAttachmentProps
  extends Omit<HTMLAttributes<HTMLAnchorElement>, 'children' | 'href'> {
  readonly url: string;
  readonly fileName: string;
  readonly fileType?: string;
  readonly fileSize?: string;
  readonly download?: boolean;
}

export function JourneyMessageAttachment({
  url,
  fileName,
  fileType,
  fileSize,
  download = false,
  className,
  ...props
}: JourneyMessageAttachmentProps) {
  const normalizedUrl = url.trim();
  const normalizedFileName = fileName.trim();

  if (!normalizedUrl || !normalizedFileName) {
    return null;
  }

  return (
    <a
      {...props}
      href={normalizedUrl}
      target="_blank"
      rel="noopener noreferrer"
      download={download ? normalizedFileName : undefined}
      aria-label={`Open attachment: ${normalizedFileName}`}
      className={cn(
        'flex min-w-0 items-center gap-3',
        'rounded-lg border border-[var(--border)]',
        'bg-[var(--background-muted)] px-3 py-2.5',
        'transition-colors hover:bg-[var(--background)]',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-[var(--brand)]',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[var(--background)] text-[var(--foreground-secondary)]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="M8 13h8M8 17h8" />
        </svg>
      </span>

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-medium text-[var(--foreground)]">
          {normalizedFileName}
        </span>

        {(fileType || fileSize) && (
          <span className="truncate text-xs text-[var(--foreground-muted)]">
            {[fileType, fileSize].filter(Boolean).join(' · ')}
          </span>
        )}
      </span>

      <span
        aria-hidden="true"
        className="shrink-0 text-xs font-medium text-[var(--brand)]"
      >
        Open
      </span>
    </a>
  );
}

export default JourneyMessageAttachment;
