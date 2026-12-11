
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Search
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Search notification preference records.
// - Support preference and member public identifiers.
// - Delegate search state management to the parent directory.
// - Allow the current search value to be cleared.
//
// -----------------------------------------------------------------------------

import {
  Button,
} from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly disabled?: boolean;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceSearch({
  value,
  onChange,
  placeholder = 'Search by preference ID or member ID...',
  disabled = false,
}: NotificationPreferenceSearchProps) {
  const hasValue = value.length > 0;

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="flex w-full items-center gap-2">
      <div className="relative min-w-0 flex-1">
        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute left-3 top-1/2
            -translate-y-1/2 text-sm
            text-[var(--foreground-secondary)]
          "
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m16 16 4 4" />
          </svg>
        </span>

        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          disabled={disabled}
          aria-label="Search notification preferences"
          className="
            w-full rounded-lg
            border border-[var(--border)]
            bg-[var(--surface)]
            py-2 pl-10 pr-3
            text-sm text-[var(--foreground)]
            outline-none transition-colors
            placeholder:text-[var(--foreground-secondary)]
            focus:border-[var(--primary)]
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        />
      </div>

      {hasValue && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={disabled}
          onClick={() => onChange('')}
        >
          Clear
        </Button>
      )}
    </div>
  );
}

export default NotificationPreferenceSearch;
