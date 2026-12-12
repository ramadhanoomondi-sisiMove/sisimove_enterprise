
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Labels
 * -----------------------------------------------------------------------------
 *
 * Centralized presentation labels and semantic badge variants for the
 * Admin Support domain.
 *
 * Responsibilities:
 *
 * - Provide consistent human-readable Support Case status labels.
 * - Provide consistent human-readable Support Case priority labels.
 * - Provide consistent human-readable Support Case category labels.
 * - Map statuses to the shared design-system badge variants.
 * - Map priorities to the shared design-system badge variants.
 *
 * Architectural rules:
 *
 * - Backend enum values remain unchanged.
 * - Presentation labels are defined in one place.
 * - Badge variants reuse the shared design-system BadgeVariant type.
 * - No React components or UI rendering belong in this file.
 * - No API, query, or business logic belongs in this file.
 *
 * --------------------------------------------------------------------------- */

import type { BadgeVariant } from '@/components/ui';

import {
  AdminSupportCaseCategory,
  AdminSupportCasePriority,
  AdminSupportCaseStatus,
} from '../models/enums';

// =============================================================================
// Support Case Status Labels
// =============================================================================

/**
 * Human-readable labels for Support Case statuses.
 *
 * Keys must remain aligned with AdminSupportCaseStatus.
 */
export const ADMIN_SUPPORT_CASE_STATUS_LABELS: Record<
  AdminSupportCaseStatus,
  string
> = {
  [AdminSupportCaseStatus.OPEN]: 'Open',

  [AdminSupportCaseStatus.IN_PROGRESS]: 'In Progress',

  [AdminSupportCaseStatus.WAITING_FOR_MEMBER]: 'Waiting for Member',

  [AdminSupportCaseStatus.WAITING_FOR_INTERNAL_ACTION]:
    'Waiting for Internal Action',

  [AdminSupportCaseStatus.RESOLVED]: 'Resolved',

  [AdminSupportCaseStatus.CLOSED]: 'Closed',

  [AdminSupportCaseStatus.CANCELLED]: 'Cancelled',
};

// =============================================================================
// Support Case Priority Labels
// =============================================================================

/**
 * Human-readable labels for Support Case priorities.
 *
 * Keys must remain aligned with AdminSupportCasePriority.
 */
export const ADMIN_SUPPORT_CASE_PRIORITY_LABELS: Record<
  AdminSupportCasePriority,
  string
> = {
  [AdminSupportCasePriority.LOW]: 'Low',

  [AdminSupportCasePriority.NORMAL]: 'Normal',

  [AdminSupportCasePriority.HIGH]: 'High',

  [AdminSupportCasePriority.URGENT]: 'Urgent',
};

// =============================================================================
// Support Case Category Labels
// =============================================================================

/**
 * Human-readable labels for Support Case categories.
 *
 * Keys must remain aligned with AdminSupportCaseCategory.
 */
export const ADMIN_SUPPORT_CASE_CATEGORY_LABELS: Record<
  AdminSupportCaseCategory,
  string
> = {
  [AdminSupportCaseCategory.JOURNEY]: 'Journey',

  [AdminSupportCaseCategory.BOOKING]: 'Booking',

  [AdminSupportCaseCategory.PAYMENT]: 'Payment',

  [AdminSupportCaseCategory.WALLET]: 'Wallet',

  [AdminSupportCaseCategory.REFUND]: 'Refund',

  [AdminSupportCaseCategory.TRUST]: 'Trust',

  [AdminSupportCaseCategory.VERIFICATION]: 'Verification',

  [AdminSupportCaseCategory.MESSAGING]: 'Messaging',

  [AdminSupportCaseCategory.ACCOUNT]: 'Account',

  [AdminSupportCaseCategory.SAFETY]: 'Safety',

  [AdminSupportCaseCategory.OTHER]: 'Other',
};

// =============================================================================
// Support Case Status Badge Variants
// =============================================================================

/**
 * Semantic badge variants for Support Case statuses.
 *
 * Uses only variants supported by the shared design-system Badge component.
 */
export const ADMIN_SUPPORT_CASE_STATUS_VARIANTS: Record<
  AdminSupportCaseStatus,
  BadgeVariant
> = {
  [AdminSupportCaseStatus.OPEN]: 'brand',

  [AdminSupportCaseStatus.IN_PROGRESS]: 'brand',

  [AdminSupportCaseStatus.WAITING_FOR_MEMBER]: 'warning',

  [AdminSupportCaseStatus.WAITING_FOR_INTERNAL_ACTION]: 'warning',

  [AdminSupportCaseStatus.RESOLVED]: 'success',

  [AdminSupportCaseStatus.CLOSED]: 'default',

  [AdminSupportCaseStatus.CANCELLED]: 'danger',
};

// =============================================================================
// Support Case Priority Badge Variants
// =============================================================================

/**
 * Semantic badge variants for Support Case priorities.
 *
 * Urgent and high-priority cases receive stronger visual emphasis.
 */
export const ADMIN_SUPPORT_CASE_PRIORITY_VARIANTS: Record<
  AdminSupportCasePriority,
  BadgeVariant
> = {
  [AdminSupportCasePriority.LOW]: 'default',

  [AdminSupportCasePriority.NORMAL]: 'brand',

  [AdminSupportCasePriority.HIGH]: 'warning',

  [AdminSupportCasePriority.URGENT]: 'danger',
};

// =============================================================================
// Label Accessors
// =============================================================================

/**
 * Resolve a Support Case status to its display label.
 */
export function getAdminSupportCaseStatusLabel(
  status: AdminSupportCaseStatus,
): string {
  return ADMIN_SUPPORT_CASE_STATUS_LABELS[status];
}

/**
 * Resolve a Support Case priority to its display label.
 */
export function getAdminSupportCasePriorityLabel(
  priority: AdminSupportCasePriority,
): string {
  return ADMIN_SUPPORT_CASE_PRIORITY_LABELS[priority];
}

/**
 * Resolve a Support Case category to its display label.
 */
export function getAdminSupportCaseCategoryLabel(
  category: AdminSupportCaseCategory,
): string {
  return ADMIN_SUPPORT_CASE_CATEGORY_LABELS[category];
}

// =============================================================================
// Badge Variant Accessors
// =============================================================================

/**
 * Resolve the semantic badge variant for a Support Case status.
 */
export function getAdminSupportCaseStatusVariant(
  status: AdminSupportCaseStatus,
): BadgeVariant {
  return ADMIN_SUPPORT_CASE_STATUS_VARIANTS[status];
}

/**
 * Resolve the semantic badge variant for a Support Case priority.
 */
export function getAdminSupportCasePriorityVariant(
  priority: AdminSupportCasePriority,
): BadgeVariant {
  return ADMIN_SUPPORT_CASE_PRIORITY_VARIANTS[priority];
}
