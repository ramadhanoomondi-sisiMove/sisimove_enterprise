import type {
  HTMLAttributes,
} from 'react';

export interface PermissionPublicIdProps
  extends HTMLAttributes<HTMLSpanElement> {
  publicId: string;
}

export function PermissionPublicId({
  publicId,
  className,
  ...props
}: PermissionPublicIdProps) {
  const value = publicId.trim();

  return (
    <span
      {...props}
      title={value || undefined}
      className={[
        'inline-block',
        'max-w-full',
        'truncate',
        'font-mono',
        'text-xs',
        'text-[var(--foreground-muted)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {value || '—'}
    </span>
  );
}