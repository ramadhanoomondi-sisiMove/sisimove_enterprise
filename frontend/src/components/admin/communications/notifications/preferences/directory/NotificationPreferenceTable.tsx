
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Table
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render the notification preference directory table.
// - Display notification preference records.
// - Delegate row rendering to NotificationPreferenceTableRow.
// - Forward preference editing to the parent component.
// - Provide an empty state when no preferences exist.
//
// -----------------------------------------------------------------------------

import type {
  AdminNotificationPreference,
} from '@/features/admin/communications/notifications';

import {
  NotificationPreferenceTableRow,
} from './NotificationPreferenceTableRow';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceTableProps {
  readonly preferences: AdminNotificationPreference[];

  readonly onEdit?: (
    preference: AdminNotificationPreference,
  ) => void;
}

// =============================================================================
// Component
// =============================================================================

export function NotificationPreferenceTable({
  preferences,
  onEdit,
}: NotificationPreferenceTableProps) {
  // ---------------------------------------------------------------------------
  // Empty State
  // ---------------------------------------------------------------------------

  if (preferences.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          No notification preferences found
        </h3>

        <p className="mt-2 text-sm text-[var(--foreground-secondary)]">
          Notification preferences will appear here when they are created.
        </p>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead className="border-b border-[var(--border)] bg-[var(--background-subtle)]">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Preference
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Member
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Preference Status
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Enabled
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Disabled
              </th>

              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Last Updated
              </th>

              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[var(--foreground-secondary)]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {preferences.map((preference) => (
              <NotificationPreferenceTableRow
                key={preference.publicId}
                preference={preference}
                onEdit={onEdit}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NotificationPreferenceTable;
