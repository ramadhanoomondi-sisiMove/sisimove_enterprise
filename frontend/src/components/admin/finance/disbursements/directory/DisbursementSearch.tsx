import { Search, X } from 'lucide-react';

interface DisbursementSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function DisbursementSearch({
  value,
  onChange,
}: DisbursementSearchProps) {
  return (
    <div className="relative w-full">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search this page by ID, destination, reference..."
        aria-label="Search disbursements on this page"
        className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-10 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      <p className="mt-1 text-xs text-muted-foreground">
        Search applies to the currently loaded page only.
      </p>
    </div>
  );
}