
'use client';

import type {
  ChangeEvent,
} from 'react';

import {
  cn,
} from '@/foundation/utils/cn';

export interface NotificationPreferenceToggleProps {
  id: string;
  label: string;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function NotificationPreferenceToggle({
  id,
  label,
  enabled,
  onChange,
  description,
  disabled = false,
  className,
}: NotificationPreferenceToggleProps) {
  function handleChange(
    event: ChangeEvent<HTMLInputElement>,
  ): void {
    onChange(event.target.checked);
  }

  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex items-center gap-3',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        className,
      )}
    >
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={enabled}
        disabled={disabled}
        onChange={handleChange}
        aria-checked={enabled}
        className="peer sr-only"
      />

      <span
        aria-hidden="true"
        className={cn(
          'relative inline-flex h-6 w-11 shrink-0 items-center',
          'rounded-full border border-transparent',
          'transition-colors duration-200',
          'bg-[var(--background-muted)]',
          'peer-checked:bg-[var(--brand)]',
          'peer-focus-visible:outline-2',
          'peer-focus-visible:outline-[var(--brand)]',
          'peer-focus-visible:outline-offset-2',
          'peer-disabled:cursor-not-allowed',
        )}
      >
        <span
          className={cn(
            'inline-block h-5 w-5 rounded-full',
            'bg-white shadow-sm',
            'transition-transform duration-200',
            'translate-x-0.5',
            'peer-checked:translate-x-[22px]',
          )}
        />
      </span>

      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="text-sm font-medium text-foreground">
          {label}
        </span>

        {description && (
          <span className="text-xs text-muted-foreground">
            {description}
          </span>
        )}
      </span>
    </label>
  );
}

export default NotificationPreferenceToggle;
