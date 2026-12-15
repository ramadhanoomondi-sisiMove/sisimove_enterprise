
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Search
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Capture the user's audit event search text.
 * - Emit changes to the parent component.
 * - Remain controlled by the consuming page or hook.
 * - Perform no API requests or local filtering.
 *
 * -----------------------------------------------------------------------------
 */

import {
  Input,
} from '@/components/ui';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly disabled?: boolean;
  readonly className?: string;
}


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventSearch({
  value,
  onChange,
  disabled = false,
  className,
}: AdminAuditEventSearchProps) {
  return (
    <Input
      id="admin-audit-event-search"
      type="search"
      label="Search audit events"
      placeholder="Search event name, ID, aggregate or correlation..."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      disabled={disabled}
      autoComplete="off"
      className={className}
    />
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventSearch;
