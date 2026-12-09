import type { HTMLAttributes } from 'react';

import { cn } from '@/foundation/utils/cn';

export interface MessagingPublicIdProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  publicId: string;
  label?: string;
  truncate?: boolean;
}

export function MessagingPublicId({
  publicId,
  label,
  truncate = true,
  className,
  ...props
}: MessagingPublicIdProps) {
  const value = publicId.trim();

  if (!value) {
    return null;
  }

  return (
    <span
      title={value}
      className={cn(
        'inline-flex min-w-0 items-center gap-1.5',
        'text-xs text-[var(--foreground-muted)]',
        className,
      )}
      {...props}
    >
      {label && (
        <span className="shrink-0">
          {label}
        </span>
      )}

      <code
        className={cn(
          'font-mono text-[var(--foreground-secondary)]',
          truncate && 'truncate',
        )}
      >
        {value}
      </code>
    </span>
  );
}