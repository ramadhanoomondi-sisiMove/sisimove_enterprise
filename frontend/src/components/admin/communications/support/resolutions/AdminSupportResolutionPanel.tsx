
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Resolution Panel
 * -----------------------------------------------------------------------------
 *
 * Displays the resolution section of a support case.
 *
 * Responsibilities:
 *
 * - Provide a consistent resolution section layout.
 * - Display the resolution summary.
 * - Provide an optional parent-controlled action area.
 * - Support an optional section description.
 *
 * The parent component owns:
 * - Resolution loading and error states.
 * - Resolution permissions.
 * - Resolution creation and updates.
 * - API mutations and navigation.
 *
 * -----------------------------------------------------------------------------
 */

import type { ReactNode } from 'react';

import { FileCheck } from 'lucide-react';

import type {
  AdminSupportResolution,
} from '@/features/admin/communications/support';

import { AdminSupportSectionHeader } from '../shared';

import { AdminSupportResolutionSummary } from './AdminSupportResolutionSummary';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportResolutionPanelProps {
  /** Recorded resolution, if one exists. */
  resolution?: AdminSupportResolution | null;

  /** Optional actions supplied by the parent component. */
  actions?: ReactNode;

  /** Optional section description. */
  description?: string;

  /** Additional CSS classes. */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportResolutionPanel({
  resolution,
  actions,
  description = 'Review the recorded outcome and resolution details for this support case.',
  className,
}: AdminSupportResolutionPanelProps) {
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section
      aria-label="Support case resolution"
      className={className}
    >
      <div className="space-y-4">
        {/* ----------------------------------------------------------------- */}
        {/* Section Header                                                    */}
        {/* ----------------------------------------------------------------- */}

        <AdminSupportSectionHeader
          title="Resolution"
          description={description}
          headingLevel={3}
          leadingContent={
            <FileCheck
              size={19}
              aria-hidden="true"
            />
          }
          actions={actions}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Resolution Summary                                                */}
        {/* ----------------------------------------------------------------- */}

        <AdminSupportResolutionSummary
          resolution={resolution}
        />
      </div>
    </section>
  );
}
