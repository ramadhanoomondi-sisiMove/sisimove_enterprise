// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Log Access Notice
// -----------------------------------------------------------------------------
//
// Communicates the access restrictions and read-only nature of the Audit Log.
//
// Responsibilities:
// - Explain that Audit Log access is permission-protected.
// - Identify the required audit-log:read permission.
// - Communicate that the Audit Log is read-only.
// - Clarify that viewing audit records does not modify them.
//
// Security principles:
// - Does not grant or modify permissions.
// - Does not perform authorization checks.
// - Does not expose sensitive audit event information.
// - Does not provide administrative mutation actions.
//
// Design principles:
// - Presentational component.
// - No API requests.
// - No internal state.
// - Reusable across Audit Log pages.
//
// -----------------------------------------------------------------------------

import { ShieldCheck, LockKeyhole } from 'lucide-react';

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditLogAccessNoticeProps {
  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditLogAccessNotice({
  className,
}: AdminAuditLogAccessNoticeProps) {
  return (
    <section
      aria-labelledby="admin-audit-log-access-notice-title"
      className={cn(
        'rounded-xl border border-[var(--border)]',
        'bg-[var(--surface-secondary)]',
        'p-4 sm:p-5',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center',
            'rounded-lg bg-[var(--surface)]',
            'text-[var(--foreground-secondary)]',
          )}
          aria-hidden="true"
        >
          <ShieldCheck className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <h3
            id="admin-audit-log-access-notice-title"
            className="text-sm font-semibold text-[var(--foreground)]"
          >
            Protected Audit Log
          </h3>

          <p className="mt-1 text-sm leading-6 text-[var(--foreground-secondary)]">
            Audit Log access is restricted to administrators with the
            required <code className="font-mono">audit-log:read</code>{' '}
            permission.
          </p>

          <div className="mt-3 flex items-start gap-2">
            <LockKeyhole
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--foreground-secondary)]"
              aria-hidden="true"
            />

            <p className="text-xs leading-5 text-[var(--foreground-secondary)]">
              This is a read-only audit interface. Viewing audit records
              does not modify the underlying records.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditLogAccessNotice;