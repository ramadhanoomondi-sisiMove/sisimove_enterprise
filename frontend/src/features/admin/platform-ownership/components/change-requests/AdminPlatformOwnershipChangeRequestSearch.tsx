
'use client';

import { Search, X } from 'lucide-react';

export interface AdminPlatformOwnershipChangeRequestSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function AdminPlatformOwnershipChangeRequestSearch({
  value,
  onChange,
  placeholder = 'Search request ID, identity, or reason',
  className,
}: AdminPlatformOwnershipChangeRequestSearchProps) {
  return (
    <div className={['relative min-w-0', className].filter(Boolean).join(' ')}>
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--foreground-muted)]"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Search ownership change requests"
        className={[
          'min-h-10 w-full rounded-[var(--radius-md)] border',
          'border-[var(--border)] bg-[var(--surface)] pl-9 pr-10',
          'text-sm text-[var(--foreground)] outline-none',
          'placeholder:text-[var(--foreground-subtle)]',
          'focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/10',
        ].join(' ')}
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
