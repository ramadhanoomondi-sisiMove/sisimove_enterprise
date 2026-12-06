
import type {
  HTMLAttributes,
} from 'react';

interface PermissionValueProps
  extends HTMLAttributes<HTMLSpanElement> {
  value: string;
  label: string;
}

export function PermissionValue({
  value,
  label,
  className,
  ...props
}: PermissionValueProps) {
  const normalizedValue = value.trim();

  return (
    <span
      {...props}
      title={`${label}: ${normalizedValue || 'Not provided'}`}
      className={[
        'inline-flex',
        'min-w-0',
        'max-w-full',
        'truncate',
        'font-mono',
        'text-sm',
        'text-[var(--foreground)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {normalizedValue || '—'}
    </span>
  );
}
