'use client';

import type {
  InputHTMLAttributes,
} from 'react';

import { cn } from '@/foundation/utils/cn';

export interface PermissionSearchProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'value' | 'onChange'
  > {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function PermissionSearch({
  value,
  onChange,
  className,
  placeholder = 'Search permissions by name, code, resource or action...',
  disabled,
  ...props
}: PermissionSearchProps) {
  return (
    <div className="relative w-full">
      <label
        htmlFor="permission-directory-search"
        className="sr-only"
      >
        Search permissions
      </label>

      <input
        {...props}
        id="permission-directory-search"
        type="search"
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={cn(
          'w-full rounded-[var(--radius-md)]',
          'border border-[var(--border)]',
          'bg-[var(--surface)]',
          'px-3 py-2.5',
          'text-sm text-[var(--foreground)]',
          'placeholder:text-[var(--foreground-muted)]',
          'outline-none transition-colors',
          'focus:border-[var(--brand)]',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
      />
    </div>
  );
}