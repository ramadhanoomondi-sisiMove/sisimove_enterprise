
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Overview Header
 * -----------------------------------------------------------------------------
 *
 * Displays the heading and introductory context for the Support Control
 * Center overview.
 *
 * Responsibilities:
 *
 * - Identify the Support Control Center.
 * - Display introductory information.
 * - Support optional page-level actions.
 * - Establish a consistent heading for the overview dashboard.
 *
 * Design principles:
 *
 * - Presentational component only.
 * - No API calls or data fetching.
 * - No internal state.
 * - Reuses the shared Support section header.
 *
 * -------------------------------------------------------------------------- */

import { LifeBuoy } from 'lucide-react';

import {
  AdminSupportSectionHeader,
} from '../shared';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportOverviewHeaderProps {
  /**
   * Optional supporting description.
   */
  description?: string;

  /**
   * Optional actions displayed alongside the heading.
   */
  actions?: React.ReactNode;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportOverviewHeader({
  description = 'Monitor support cases, track operational activity, and coordinate member assistance.',
  actions,
  className,
}: AdminSupportOverviewHeaderProps) {
  return (
    <div className={className}>
      <AdminSupportSectionHeader
        title="Support Control Center"
        description={description}
        headingLevel={2}
        actions={actions}
        leadingContent={
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-soft)] text-[var(--brand)]">
            <LifeBuoy
              className="h-5 w-5"
              aria-hidden="true"
            />
          </div>
        }
      />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportOverviewHeader;
