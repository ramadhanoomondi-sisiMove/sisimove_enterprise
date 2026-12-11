
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Preference Table Row
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Render one notification preference record.
// - Reuse shared Notification presentation components.
// - Provide navigation to the preference detail page.
// - Forward preference update callbacks to NotificationPreferenceActionMenu.
// - Use canonical public identifiers.
// - Never expose internal database identifiers.
//
// -----------------------------------------------------------------------------

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import type {
  AdminNotificationPreference,
} from '@/features/admin/communications/notifications';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import {
  NotificationPreferenceActionMenu,
} from '@/components/admin/communications/notifications/operations/preferences/NotificationPreferenceActionMenu';

import {
  NotificationDate,
  NotificationPublicId,
} from '../../shared';

// =============================================================================
// Types
// =============================================================================

export interface NotificationPreferenceTableRowProps {
  readonly preference: AdminNotificationPreference;

  readonly onEdit?: (
    preference: AdminNotificationPreference,
  ) => void;
}

// =============================================================================
// Notification Preference Table Row
// =============================================================================

export function NotificationPreferenceTableRow({
  preference,
  onEdit,
}: NotificationPreferenceTableRowProps) {
  const router = useRouter();

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  const handleView = () => {
    router.push(
      ADMIN_ROUTES.NOTIFICATION_PREFERENCE(
        preference.publicId,
      ),
    );
  };

  // ---------------------------------------------------------------------------
  // Preference Operations
  // ---------------------------------------------------------------------------

  const handleEdit = () => {
    onEdit?.(preference);
  };

  // ---------------------------------------------------------------------------
  // Preference Status
  // ---------------------------------------------------------------------------

  const preferenceStatus = preference.areAllEnabled
    ? {
        label: 'All Enabled',
        className:
          'border-emerald-500/20 bg-emerald-500/10 text-emerald-600',
      }
    : preference.areAllDisabled
      ? {
          label: 'All Disabled',
          className:
            'border-[var(--border)] bg-[var(--background-subtle)] text-[var(--foreground-secondary)]',
        }
      : {
          label: 'Partially Enabled',
          className:
            'border-amber-500/20 bg-amber-500/10 text-amber-600',
        };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <tr className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--background-subtle)]">

      {/* Preference Identity */}

      <td className="px-4 py-4">
        <div className="min-w-0 space-y-2">
          <Link
            href={ADMIN_ROUTES.NOTIFICATION_PREFERENCE(
              preference.publicId,
            )}
            className="text-sm font-semibold text-[var(--foreground)] transition-colors hover:text-[var(--brand)]"
          >
            Notification Preferences
          </Link>

          <NotificationPublicId
            publicId={preference.publicId}
          />
        </div>
      </td>

      {/* Member Reference */}

      <td className="whitespace-nowrap px-4 py-4">
        <NotificationPublicId
          publicId={preference.memberPublicId}
        />
      </td>

      {/* Preference Status */}

      <td className="whitespace-nowrap px-4 py-4">
        <span
          className={`
            inline-flex items-center rounded-full
            border px-2.5 py-1 text-xs font-medium
            ${preferenceStatus.className}
          `}
        >
          {preferenceStatus.label}
        </span>
      </td>

      {/* Enabled Categories */}

      <td className="whitespace-nowrap px-4 py-4">
        <span className="text-sm font-semibold text-emerald-600">
          {preference.enabledPreferenceCount}
        </span>
      </td>

      {/* Disabled Categories */}

      <td className="whitespace-nowrap px-4 py-4">
        <span className="text-sm font-semibold text-[var(--foreground-secondary)]">
          {preference.disabledPreferenceCount}
        </span>
      </td>

      {/* Last Updated */}

      <td className="whitespace-nowrap px-4 py-4 text-sm text-[var(--foreground-secondary)]">
        <NotificationDate
          value={preference.updatedAt}
        />
      </td>

      {/* Operations */}

      <td className="whitespace-nowrap px-4 py-4 text-right">
        <NotificationPreferenceActionMenu
          onView={handleView}
          onEdit={onEdit ? handleEdit : undefined}
        />
      </td>

    </tr>
  );
}

export default NotificationPreferenceTableRow;
