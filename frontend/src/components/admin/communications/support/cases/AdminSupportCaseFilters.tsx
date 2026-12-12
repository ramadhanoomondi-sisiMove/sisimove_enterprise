
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Filters
 * -----------------------------------------------------------------------------
 *
 * Provides reusable filters for Support case collections.
 *
 * Responsibilities:
 *
 * - Filter Support cases by lifecycle status.
 * - Filter Support cases by operational priority.
 * - Filter Support cases by category.
 * - Notify the parent when filter values change.
 * - Provide a reset action for all filters.
 * - Reuse centralized Support labels and shared Select primitive.
 *
 * Design principles:
 *
 * - Presentational component.
 * - No API calls or data fetching.
 * - No internal filter state.
 * - Parent component owns filtering state and logic.
 * - Uses backend-defined Support enums.
 *
 * -------------------------------------------------------------------------- */

import { RotateCcw } from 'lucide-react';

import {
  Button,
  Select,
  type SelectOption,
} from '@/components/ui';

import {
  AdminSupportCaseStatus,
  AdminSupportCasePriority,
  AdminSupportCaseCategory,
} from '@/features/admin/communications/support';

import {
  getAdminSupportCaseStatusLabel,
  getAdminSupportCasePriorityLabel,
  getAdminSupportCaseCategoryLabel,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Component Props
// =============================================================================

export interface AdminSupportCaseFiltersProps {
  /**
   * Currently selected case status.
   * An empty string represents all statuses.
   */
  status: AdminSupportCaseStatus | '';

  /**
   * Currently selected case priority.
   * An empty string represents all priorities.
   */
  priority: AdminSupportCasePriority | '';

  /**
   * Currently selected case category.
   * An empty string represents all categories.
   */
  category: AdminSupportCaseCategory | '';

  /**
   * Called when the status filter changes.
   */
  onStatusChange: (status: AdminSupportCaseStatus | '') => void;

  /**
   * Called when the priority filter changes.
   */
  onPriorityChange: (priority: AdminSupportCasePriority | '') => void;

  /**
   * Called when the category filter changes.
   */
  onCategoryChange: (category: AdminSupportCaseCategory | '') => void;

  /**
   * Called when all filters are reset.
   */
  onReset: () => void;

  /**
   * Disables all filter controls.
   */
  disabled?: boolean;

  /**
   * Optional additional CSS classes.
   */
  className?: string;
}

// =============================================================================
// Filter Options
// =============================================================================

const STATUS_OPTIONS: SelectOption[] = [
  { value: '', label: 'All statuses' },
  ...Object.values(AdminSupportCaseStatus).map((status) => ({
    value: status,
    label: getAdminSupportCaseStatusLabel(status),
  })),
];

const PRIORITY_OPTIONS: SelectOption[] = [
  { value: '', label: 'All priorities' },
  ...Object.values(AdminSupportCasePriority).map((priority) => ({
    value: priority,
    label: getAdminSupportCasePriorityLabel(priority),
  })),
];

const CATEGORY_OPTIONS: SelectOption[] = [
  { value: '', label: 'All categories' },
  ...Object.values(AdminSupportCaseCategory).map((category) => ({
    value: category,
    label: getAdminSupportCaseCategoryLabel(category),
  })),
];

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseFilters({
  status,
  priority,
  category,
  onStatusChange,
  onPriorityChange,
  onCategoryChange,
  onReset,
  disabled = false,
  className,
}: AdminSupportCaseFiltersProps) {
  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      className={[
        'flex',
        'flex-col',
        'gap-4',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Filter Controls                                                    */}
      {/* ------------------------------------------------------------------ */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {/* Status Filter */}

        <Select
          id="admin-support-case-status-filter"
          label="Status"
          value={status}
          onChange={(event) =>
            onStatusChange(
              event.currentTarget.value as AdminSupportCaseStatus | '',
            )
          }
          options={STATUS_OPTIONS}
          disabled={disabled}
        />

        {/* Priority Filter */}

        <Select
          id="admin-support-case-priority-filter"
          label="Priority"
          value={priority}
          onChange={(event) =>
            onPriorityChange(
              event.currentTarget.value as AdminSupportCasePriority | '',
            )
          }
          options={PRIORITY_OPTIONS}
          disabled={disabled}
        />

        {/* Category Filter */}

        <Select
          id="admin-support-case-category-filter"
          label="Category"
          value={category}
          onChange={(event) =>
            onCategoryChange(
              event.currentTarget.value as AdminSupportCaseCategory | '',
            )
          }
          options={CATEGORY_OPTIONS}
          disabled={disabled}
        />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Reset Filters                                                      */}
      {/* ------------------------------------------------------------------ */}

      <div className="flex justify-end">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onReset}
          disabled={disabled}
        >
          <RotateCcw
            className="mr-2 h-4 w-4"
            aria-hidden="true"
          />
          Reset filters
        </Button>
      </div>
    </div>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportCaseFilters;
