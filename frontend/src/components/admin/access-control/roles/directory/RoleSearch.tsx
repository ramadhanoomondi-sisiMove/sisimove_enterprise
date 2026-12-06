import { Input } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface RoleSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly className?: string;
  readonly disabled?: boolean;
}

// =============================================================================
// Role Search
// =============================================================================

export function RoleSearch({
  value,
  onChange,
  placeholder = 'Search by role name, code, description or public ID...',
  className,
  disabled = false,
}: RoleSearchProps) {
  return (
    <div className={className}>
      <Input
        id="role-directory-search"
        type="search"
        aria-label="Search roles"
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}

export default RoleSearch;