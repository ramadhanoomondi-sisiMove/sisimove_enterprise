
import type { ChangeEvent } from 'react';

// -----------------------------------------------------------------------------
// sisiMove Admin — Settlement Search
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Capture a settlement directory search term.
// - Delegate search state to the parent.
//
// Architecture:
// - Controlled component.
// - No filtering or API access.
// -----------------------------------------------------------------------------

export interface SettlementSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly className?: string;
}

export function SettlementSearch({
  value,
  onChange,
  placeholder = 'Search by settlement ID, status or reference...',
  className,
}: SettlementSearchProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <div className={className}>
      <label
        htmlFor="settlement-directory-search"
        className="sr-only"
      >
        Search settlements
      </label>

      <input
        id="settlement-directory-search"
        type="search"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className={[
          'w-full rounded-[var(--radius-md)] border',
          'border-[var(--border)] bg-[var(--surface)]',
          'px-3 py-2.5 text-sm text-[var(--foreground)]',
          'placeholder:text-[var(--foreground-muted)]',
          'outline-none transition-colors',
          'focus:border-[var(--brand)]',
          'focus:ring-2 focus:ring-[var(--brand)]/15',
        ].join(' ')}
      />
    </div>
  );
}
