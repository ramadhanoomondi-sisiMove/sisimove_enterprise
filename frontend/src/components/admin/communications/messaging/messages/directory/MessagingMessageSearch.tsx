
// -----------------------------------------------------------------------------
// sisiMove — Admin Messaging Message Search
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Capture the administrator's message search query.
// - Support searching message identifiers and content.
// - Delegate search state to the parent directory.
// - Support disabled state.
//
// -----------------------------------------------------------------------------

import {
  Search,
  X,
} from 'lucide-react';

import {
  Button,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingMessageSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
  readonly placeholder?: string;
  readonly className?: string;
}

// =============================================================================
// Messaging Message Search
// =============================================================================

export function MessagingMessageSearch({
  value,
  onChange,
  disabled = false,
  placeholder = 'Search messages, content, sender or conversation ID...',
  className,
}: MessagingMessageSearchProps) {
  return (
    <div
      className={cn('relative w-full', className)}
    >
      {/* Search Icon */}

      <Search
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--foreground-muted)]"
      />

      {/* Search Input */}

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Search messaging messages"
        className={cn(
          'h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] pl-10 pr-11 text-sm text-[var(--foreground)] outline-none transition-colors',
          'placeholder:text-[var(--foreground-muted)]',
          'focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10',
          'disabled:cursor-not-allowed disabled:opacity-50',
        )}
      />

      {/* Clear Search */}

      {value.length > 0 && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onChange('')}
          disabled={disabled}
          aria-label="Clear message search"
          className="absolute right-2 top-1/2 h-7 w-7 -translate-y-1/2 p-0"
        >
          <X size={15} aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}

export default MessagingMessageSearch;
