'use client';

export interface IdentitySearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
}

export function IdentitySearch({
  value,
  onChange,
  disabled = false,
}: IdentitySearchProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="identity-directory-search"
        className="mb-1.5 block text-sm font-medium text-[var(--foreground-secondary)]"
      >
        Search identities
      </label>

      <div className="relative">
        <input
          id="identity-directory-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Email, phone number, or public ID"
          maxLength={200}
          disabled={disabled}
          className="min-h-10 w-full rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--foreground-muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-[var(--brand)]/15 disabled:cursor-not-allowed disabled:opacity-60"
        />
      </div>
    </div>
  );
}