
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Statistics
 * -----------------------------------------------------------------------------
 *
 * Composes the Audit Statistics page.
 *
 * Responsibilities:
 * - Display the statistics page header.
 * - Display overall audit event metrics.
 * - Display event distribution by category.
 * - Display event distribution by source.
 * - Support loading states.
 * - Delegate page-level actions to the parent.
 *
 * Design principles:
 * - Composition component.
 * - No API requests.
 * - No internal state.
 * - No independent statistics calculations.
 * - Uses the existing AdminAuditStatistics model.
 *
 * -------------------------------------------------------------------------- */

import type { ReactNode } from 'react';

import { cn } from '@/foundation/utils/cn';

import type {
  AdminAuditStatistics as AdminAuditStatisticsModel,
} from '../../models';

import {
  AdminAuditLogSummaryCards,
} from '../overview/AdminAuditLogSummaryCards';

import {
  AdminAuditLogAccessNotice,
} from '../security/AdminAuditLogAccessNotice';

import {
  AdminAuditStatisticsHeader,
} from './AdminAuditStatisticsHeader';

import {
  AdminAuditStatisticsOverview,
} from './AdminAuditStatisticsOverview';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminAuditStatisticsProps {
  /**
   * Statistics returned by the Audit Log statistics endpoint.
   */
  statistics: AdminAuditStatisticsModel;

  /**
   * Indicates whether statistics are loading.
   */
  isLoading?: boolean;

  /**
   * Optional actions displayed alongside the page heading.
   */
  headerActions?: ReactNode;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Component
// =============================================================================

export function AdminAuditStatistics({
  statistics,
  isLoading = false,
  headerActions,
  className,
}: AdminAuditStatisticsProps) {
  return (
    <div
      className={cn(
        'flex w-full flex-col gap-6',
        className,
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Page Header                                                         */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditStatisticsHeader
        actions={headerActions}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Summary Metrics                                                     */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogSummaryCards
        statistics={statistics}
        isLoading={isLoading}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Category and Source Distribution                                    */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditStatisticsOverview
        statistics={statistics}
        isLoading={isLoading}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Access and Security Notice                                          */}
      {/* ------------------------------------------------------------------- */}

      <AdminAuditLogAccessNotice />
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditStatistics;
