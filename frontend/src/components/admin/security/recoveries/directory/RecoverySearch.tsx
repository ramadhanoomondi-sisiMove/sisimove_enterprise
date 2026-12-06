
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Recovery Search
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Provide a controlled search input for the recovery directory.
// - Allow searching by recovery public ID or identity public ID.
// - Delegate search state and filtering to the parent.
//
// -----------------------------------------------------------------------------

import {
  Input,
} from '@/components/ui';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface RecoverySearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Recovery Search
// -----------------------------------------------------------------------------

export function RecoverySearch({
  value,
  onChange,
  disabled = false,
  className,
}: RecoverySearchProps) {
  return (
    <div className={className}>
      <Input
        id="recovery-directory-search"
        type="search"
        label="Search recoveries"
        placeholder="Search by recovery ID or identity ID..."
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
        }}
        disabled={disabled}
        helperText="Search using a recovery public ID or identity public ID."
        fullWidth
      />
    </div>
  );
}
