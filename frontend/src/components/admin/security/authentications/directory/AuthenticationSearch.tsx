
import { cn } from '@/foundation/utils/cn';

export interface AuthenticationSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly className?: string;
}

export function AuthenticationSearch({
  value,
  onChange,
  placeholder = 'Search authentication ID, identity ID, or status...',
  className,
}: AuthenticationSearchProps) {
  return (
    <div className={cn('relative', className)}>
      <label
        htmlFor="authentication-directory-search"
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        Search
      </label>

      <input
        id="authentication-directory-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
      />
    </div>
  );
}
