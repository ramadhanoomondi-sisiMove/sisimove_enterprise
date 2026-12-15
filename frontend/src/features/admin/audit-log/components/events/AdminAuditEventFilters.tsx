
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Audit Event Filters
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Display structured audit event filters.
// - Emit controlled filter changes.
// - Support clearing all structured filters.
// - Prevent invalid date-range selection.
// - Remain independent of API requests and query orchestration.
//
// Architectural boundaries:
// - The parent owns filter state.
// - The API layer owns query serialization.
// - The backend owns filtering and validation.
// - This component performs no local event filtering.
//
// -----------------------------------------------------------------------------

import {
  useCallback,
} from 'react';

import type {
  ChangeEvent,
} from 'react';

import {
  Button,
  Input,
  Select,
} from '@/components/ui';

import {
  cn,
} from '@/foundation/utils/cn';

import type {
  AdminAuditEventFilter,
} from '../../api';

import {
  AdminAuditEventCategory,
  AdminAuditEventSource,
} from '../../models/enums';

// =============================================================================
// Types
// =============================================================================

/**
 * Structured filters supported by the audit-event endpoint.
 *
 * Pagination and free-text search are managed separately.
 *
 * Partial is intentional: cleared filters are omitted rather than
 * explicitly assigned undefined, supporting exactOptionalPropertyTypes.
 */
export type AdminAuditEventFilterValues = Partial<
  Pick<
    AdminAuditEventFilter,
    | 'category'
    | 'source'
    | 'eventName'
    | 'actorPublicId'
    | 'aggregateType'
    | 'aggregateId'
    | 'correlationId'
    | 'fromDate'
    | 'toDate'
  >
>;

export interface AdminAuditEventFiltersProps {
  readonly value: AdminAuditEventFilterValues;

  readonly onChange: (
    value: AdminAuditEventFilterValues,
  ) => void;

  readonly onReset?: () => void;

  readonly disabled?: boolean;

  readonly className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const EMPTY_FILTERS: AdminAuditEventFilterValues = {};

const CATEGORY_OPTIONS = [
  {
    value: '',
    label: 'All categories',
  },
  {
    value: AdminAuditEventCategory.DOMAIN,
    label: 'Domain',
  },
  {
    value: AdminAuditEventCategory.INTEGRATION,
    label: 'Integration',
  },
  {
    value: AdminAuditEventCategory.SECURITY,
    label: 'Security',
  },
  {
    value: AdminAuditEventCategory.PLATFORM_OWNERSHIP,
    label: 'Platform ownership',
  },
];

const SOURCE_OPTIONS = [
  {
    value: '',
    label: 'All sources',
  },
  {
    value: AdminAuditEventSource.STORED_EVENT,
    label: 'Stored event',
  },
  {
    value: AdminAuditEventSource.PLATFORM_OWNERSHIP,
    label: 'Platform ownership',
  },
];

// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventFilters({
  value,
  onChange,
  onReset,
  disabled = false,
  className,
}: AdminAuditEventFiltersProps) {

  // ===========================================================================
  // Change Handling
  // ===========================================================================

  /**
   * Updates one filter while removing cleared properties.
   *
   * Object.assign is used for the computed property update to avoid
   * generic indexed-assignment problems with strict TypeScript.
   */
  const updateFilter = useCallback(
    <K extends keyof AdminAuditEventFilterValues>(
      key: K,
      nextValue: AdminAuditEventFilterValues[K],
    ): void => {
      const nextFilters: AdminAuditEventFilterValues = {
        ...value,
      };

      if (nextValue === undefined || nextValue === '') {
        delete nextFilters[key];
      } else {
        Object.assign(nextFilters, {
          [key]: nextValue,
        });
      }

      onChange(nextFilters);
    },
    [value, onChange],
  );

  // ===========================================================================
  // Select Handlers
  // ===========================================================================

  const handleCategoryChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>): void => {
      const nextValue = event.target.value;

      updateFilter(
        'category',
        nextValue === ''
          ? undefined
          : nextValue as AdminAuditEventCategory,
      );
    },
    [updateFilter],
  );

  const handleSourceChange = useCallback(
    (event: ChangeEvent<HTMLSelectElement>): void => {
      const nextValue = event.target.value;

      updateFilter(
        'source',
        nextValue === ''
          ? undefined
          : nextValue as AdminAuditEventSource,
      );
    },
    [updateFilter],
  );

  // ===========================================================================
  // Reset
  // ===========================================================================

  const handleReset = useCallback((): void => {
    if (disabled) {
      return;
    }

    if (onReset) {
      onReset();
      return;
    }

    onChange(EMPTY_FILTERS);
  }, [disabled, onReset, onChange]);

  // ===========================================================================
  // Date Validation
  // ===========================================================================

  /**
   * ISO date strings use YYYY-MM-DD, so lexical comparison
   * correctly identifies reversed date ranges.
   */
  const invalidDateRange = Boolean(
    value.fromDate &&
    value.toDate &&
    value.fromDate > value.toDate,
  );

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <section
      aria-label="Audit event filters"
      className={cn(
        'space-y-4',
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Category */}

        <Select
          label="Category"
          options={CATEGORY_OPTIONS}
          value={value.category ?? ''}
          onChange={handleCategoryChange}
          disabled={disabled}
        />

        {/* Source */}

        <Select
          label="Source"
          options={SOURCE_OPTIONS}
          value={value.source ?? ''}
          onChange={handleSourceChange}
          disabled={disabled}
        />

        {/* Event Name */}

        <Input
          id="admin-audit-event-name"
          label="Event name"
          placeholder="Enter event name"
          value={value.eventName ?? ''}
          onChange={(event) =>
            updateFilter(
              'eventName',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

        {/* Actor */}

        <Input
          id="admin-audit-event-actor"
          label="Actor public ID"
          placeholder="Enter actor public ID"
          value={value.actorPublicId ?? ''}
          onChange={(event) =>
            updateFilter(
              'actorPublicId',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

        {/* Aggregate Type */}

        <Input
          id="admin-audit-event-aggregate-type"
          label="Aggregate type"
          placeholder="Enter aggregate type"
          value={value.aggregateType ?? ''}
          onChange={(event) =>
            updateFilter(
              'aggregateType',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

        {/* Aggregate ID */}

        <Input
          id="admin-audit-event-aggregate-id"
          label="Aggregate ID"
          placeholder="Enter aggregate ID"
          value={value.aggregateId ?? ''}
          onChange={(event) =>
            updateFilter(
              'aggregateId',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

        {/* Correlation ID */}

        <Input
          id="admin-audit-event-correlation-id"
          label="Correlation ID"
          placeholder="Enter correlation ID"
          value={value.correlationId ?? ''}
          onChange={(event) =>
            updateFilter(
              'correlationId',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

        {/* From Date */}

        <Input
          id="admin-audit-event-from-date"
          type="date"
          label="From date"
          value={value.fromDate ?? ''}
          max={value.toDate}
          onChange={(event) =>
            updateFilter(
              'fromDate',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

        {/* To Date */}

        <Input
          id="admin-audit-event-to-date"
          type="date"
          label="To date"
          value={value.toDate ?? ''}
          min={value.fromDate}
          onChange={(event) =>
            updateFilter(
              'toDate',
              event.target.value || undefined,
            )
          }
          disabled={disabled}
        />

      </div>

      {/* Date Range Validation */}

      {invalidDateRange && (
        <p
          role="alert"
          className="text-sm text-[var(--danger)]"
        >
          The start date cannot be later than the end date.
        </p>
      )}

      {/* Actions */}

      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleReset}
          disabled={disabled}
        >
          Clear filters
        </Button>
      </div>
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventFilters;
