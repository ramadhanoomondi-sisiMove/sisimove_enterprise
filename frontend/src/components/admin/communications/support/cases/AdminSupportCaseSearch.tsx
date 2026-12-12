
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Search
 * -----------------------------------------------------------------------------
 *
 * Provides a reusable search input for Support case collections.
 *
 * Responsibilities:
 *
 * - Capture Support case search queries.
 * - Notify the parent when the search query changes.
 * - Support controlled search state.
 * - Provide an accessible clear-search action.
 * - Support disabled and customizable states.
 * - Reuse the shared application Input primitive.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No internal search state.
 * - Parent component owns search state and filtering logic.
 * - Uses native input behavior through the shared Input primitive.
 *
 * -------------------------------------------------------------------------- */

import {
  Search,
  X,
} from 'lucide-react';

import {
  Input,
} from '@/components/ui';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportCaseSearchProps {
  /**
   * Current search query.
   */
  value: string;

  /**
   * Called whenever the search query changes.
   */
  onChange: (value: string) => void;

  /**
   * Input placeholder.
   */
  placeholder?: string;

  /**
   * Optional visible input label.
   */
  label?: string;

  /**
   * Optional helper text.
   */
  helperText?: string;

  /**
   * Disables the search input and clear action.
   */
  disabled?: boolean;

  /**
   * Optional input identifier.
   */
  id?: string;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseSearch({
  value,
  onChange,
  placeholder = 'Search support cases...',
  label,
  helperText,
  disabled = false,
  id = 'admin-support-case-search',
  className,
}: AdminSupportCaseSearchProps) {
  // ---------------------------------------------------------------------------
  // Search Change Handler
  // ---------------------------------------------------------------------------

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ): void {
    onChange(event.currentTarget.value);
  }

  // ---------------------------------------------------------------------------
  // Clear Search Handler
  // ---------------------------------------------------------------------------

  function handleClear(): void {
    onChange('');
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      className={[
        'flex',
        'w-full',
        'items-start',
        'gap-2',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Search Input                                                       */}
      {/* ------------------------------------------------------------------ */}

      <div className="min-w-0 flex-1">
        <Input
          id={id}
          type="search"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          label={label}
          helperText={helperText}
          disabled={disabled}
          aria-label={label ? undefined : 'Search support cases'}
          leadingContent={
            <Search
              className="h-4 w-4"
              aria-hidden="true"
            />
          }
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Clear Search Action                                                */}
      {/* ------------------------------------------------------------------ */}

      {value.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          disabled={disabled}
          aria-label="Clear case search"
          title="Clear search"
          className={[
            'mt-0.5',
            'inline-flex',
            'h-10',
            'w-10',
            'shrink-0',
            'items-center',
            'justify-center',
            'rounded-[var(--radius-md)]',
            'border',
            'border-[var(--border)]',
            'bg-[var(--surface)]',
            'text-[var(--foreground-muted)]',
            'transition-colors',
            'hover:border-[var(--border-strong)]',
            'hover:bg-[var(--background-muted)]',
            'hover:text-[var(--foreground)]',
            'focus-visible:outline-2',
            'focus-visible:outline-[var(--brand)]',
            'disabled:cursor-not-allowed',
            'disabled:opacity-50',
          ].join(' ')}
        >
          <X
            className="h-4 w-4"
            aria-hidden="true"
          />
        </button>
      )}
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportCaseSearch;
