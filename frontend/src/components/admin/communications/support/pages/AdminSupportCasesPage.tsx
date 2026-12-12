
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Cases Page
// -----------------------------------------------------------------------------
//
// Support Case directory page.
//
// Responsibilities:
//
// - Retrieve support cases through the Admin Support Cases query hook.
// - Display loading, error, and background-fetch states.
// - Search cases using their identifying and descriptive fields.
// - Filter cases by backend-defined status, priority, and category.
// - Display the filtered collection through AdminSupportCaseTable.
// - Delegate case navigation to the parent through onSelectCase.
// - Create support cases through the existing mutation hook.
// - Provide manual refresh and last-updated information.
// - Keep search, filtering, and dialog state local to this directory page.
//
// The authenticated requester identity is derived by the backend.
// This page does not collect or submit a requester public ID.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import {
  useMemo,
  useState,
} from 'react';

import type {
  FormEvent,
  ReactNode,
} from 'react';

import {
  Plus,
  RefreshCw,
} from 'lucide-react';

// =============================================================================
// Shared UI
// =============================================================================

import {
  Button,
  Dialog,
  Input,
  Select,
  Textarea,
} from '@/components/ui';

// =============================================================================
// Support Models
// =============================================================================

import {
  AdminSupportCaseCategory,
  AdminSupportCasePriority,
  AdminSupportCaseStatus,
} from '@/features/admin/communications/support';

import type {
  AdminSupportCase,
} from '@/features/admin/communications/support';

// =============================================================================
// Support Hooks
// =============================================================================

import {
  useAdminSupportCases,
  useAdminSupportCaseMutations,
} from '@/features/admin/communications/support';

// =============================================================================
// Support Formatters
// =============================================================================

import {
  formatAdminSupportDateTime,
} from '@/features/admin/communications/support/utils';

// =============================================================================
// Components
// =============================================================================

import {
  AdminSupportCaseFilters,
  AdminSupportCaseSearch,
  AdminSupportCaseTable,
} from '@/components/admin/communications/support/cases';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCasesPageProps {
  /** Called when an administrator selects a support case. */
  onSelectCase?: (supportCasePublicId: string) => void;

  /** Optional page-level actions supplied by the parent. */
  actions?: ReactNode;

  /** Additional page container classes. */
  className?: string;
}

type CreateSupportCaseRequest =
  Parameters<
    ReturnType<typeof useAdminSupportCaseMutations>['createCase']['mutateAsync']
  >[0];

// =============================================================================
// Constants
// =============================================================================

/**
 * Stable fallback collection used before the query returns data.
 *
 * Keeping this outside the component prevents unnecessary changes to
 * memoization dependencies when query data is undefined.
 */
const EMPTY_SUPPORT_CASES: AdminSupportCase[] = [];

/**
 * Options for the new support case priority selector.
 */
const CREATE_PRIORITY_OPTIONS = [
  {
    value: '',
    label: 'Select priority',
  },
  ...Object.values(AdminSupportCasePriority).map((priority) => ({
    value: priority,
    label: priority.replaceAll('_', ' '),
  })),
];

/**
 * Options for the new support case category selector.
 */
const CREATE_CATEGORY_OPTIONS = [
  {
    value: '',
    label: 'Select category',
  },
  ...Object.values(AdminSupportCaseCategory).map((category) => ({
    value: category,
    label: category.replaceAll('_', ' '),
  })),
];

// =============================================================================
// Helpers
// =============================================================================

/**
 * Determines whether a support case matches the supplied search query.
 *
 * Searches only fields exposed by the AdminSupportCase model.
 */
function matchesSearch(
  supportCase: AdminSupportCase,
  searchTerm: string,
): boolean {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  if (!normalizedSearch) {
    return true;
  }

  const searchableValues = [
    supportCase.publicId,
    supportCase.subject,
    supportCase.description,
    supportCase.requesterPublicId,
    supportCase.assignedToPublicId,
    supportCase.referenceType,
    supportCase.referencePublicId,
  ];

  return searchableValues.some((value) =>
    value?.toLowerCase().includes(normalizedSearch),
  );
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCasesPage({
  onSelectCase,
  actions,
  className,
}: AdminSupportCasesPageProps) {
  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const supportCasesQuery = useAdminSupportCases();

  // ---------------------------------------------------------------------------
  // Mutations
  // ---------------------------------------------------------------------------

  const {
    createCase,
  } = useAdminSupportCaseMutations();

  // ---------------------------------------------------------------------------
  // Query State
  // ---------------------------------------------------------------------------

  const cases =
    supportCasesQuery.data ?? EMPTY_SUPPORT_CASES;

  const isLoading = supportCasesQuery.isLoading;

  const isError = supportCasesQuery.isError;

  const isFetching = supportCasesQuery.isFetching;

  const error = supportCasesQuery.error;

  const dataUpdatedAt = supportCasesQuery.dataUpdatedAt;

  const hasLoadedData =
    supportCasesQuery.data !== undefined;

  const hasCases = cases.length > 0;

  // ---------------------------------------------------------------------------
  // Filter State
  // ---------------------------------------------------------------------------

  const [searchTerm, setSearchTerm] = useState('');

  const [statusFilter, setStatusFilter] = useState<
    AdminSupportCaseStatus | ''
  >('');

  const [priorityFilter, setPriorityFilter] = useState<
    AdminSupportCasePriority | ''
  >('');

  const [categoryFilter, setCategoryFilter] = useState<
    AdminSupportCaseCategory | ''
  >('');

  // ---------------------------------------------------------------------------
  // Create Case Dialog State
  // ---------------------------------------------------------------------------

  const [isCreateDialogOpen, setIsCreateDialogOpen] =
    useState(false);

  const [createSubject, setCreateSubject] = useState('');

  const [createDescription, setCreateDescription] = useState('');

  const [createPriority, setCreatePriority] = useState<
    AdminSupportCasePriority | ''
  >('');

  const [createCategory, setCreateCategory] = useState<
    AdminSupportCaseCategory | ''
  >('');

  const [createReferenceType, setCreateReferenceType] =
    useState('');

  const [createReferencePublicId, setCreateReferencePublicId] =
    useState('');

  const [createValidationError, setCreateValidationError] =
    useState<string | null>(null);

  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  /**
   * Apply search and all selected filters to the loaded case collection.
   */
  const filteredCases = useMemo(() => {
    return cases.filter((supportCase) => {
      const matchesCurrentSearch = matchesSearch(
        supportCase,
        searchTerm,
      );

      const matchesStatus =
        statusFilter === '' ||
        supportCase.status === statusFilter;

      const matchesPriority =
        priorityFilter === '' ||
        supportCase.priority === priorityFilter;

      const matchesCategory =
        categoryFilter === '' ||
        supportCase.category === categoryFilter;

      return (
        matchesCurrentSearch &&
        matchesStatus &&
        matchesPriority &&
        matchesCategory
      );
    });
  }, [
    cases,
    searchTerm,
    statusFilter,
    priorityFilter,
    categoryFilter,
  ]);

  const hasActiveFilters =
    searchTerm.trim().length > 0 ||
    statusFilter !== '' ||
    priorityFilter !== '' ||
    categoryFilter !== '';

  const lastUpdatedAt =
    dataUpdatedAt > 0
      ? new Date(dataUpdatedAt)
      : undefined;

  const isInitialLoading =
    isLoading && !hasLoadedData;

  const isInitialError =
    isError && !hasLoadedData;

  const isBackgroundError =
    isError && hasLoadedData;

  const isCreatingCase = createCase.isPending;

  // ---------------------------------------------------------------------------
  // Create Case Form Helpers
  // ---------------------------------------------------------------------------

  /**
   * Reset the create case form and mutation state.
   */
  const resetCreateForm = (): void => {
    setCreateSubject('');
    setCreateDescription('');
    setCreatePriority('');
    setCreateCategory('');
    setCreateReferenceType('');
    setCreateReferencePublicId('');
    setCreateValidationError(null);

    createCase.reset();
  };

  /**
   * Open the create case dialog with a clean form.
   */
  const handleOpenCreateDialog = (): void => {
    resetCreateForm();
    setIsCreateDialogOpen(true);
  };

  /**
   * Handle dialog visibility changes.
   */
  const handleCreateDialogChange = (open: boolean): void => {
    if (isCreatingCase) {
      return;
    }

    setIsCreateDialogOpen(open);

    if (!open) {
      resetCreateForm();
    }
  };

  // ---------------------------------------------------------------------------
  // Create Case Submission
  // ---------------------------------------------------------------------------

  /**
   * Validate and submit the create support case request.
   *
   * The backend derives the requester from the authenticated identity.
   */
  const handleCreateCase = async (
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> => {
    event.preventDefault();

    setCreateValidationError(null);

    const subject = createSubject.trim();

    if (!subject) {
      setCreateValidationError(
        'A support case subject is required.',
      );
      return;
    }

    if (!createPriority || !createCategory) {
      setCreateValidationError(
        'Please select both a priority and a category.',
      );
      return;
    }

    const request: CreateSupportCaseRequest = {
      subject,
      priority: createPriority,
      category: createCategory,

      ...(createDescription.trim()
        ? {
            description: createDescription.trim(),
          }
        : {}),

      ...(createReferenceType.trim()
        ? {
            referenceType: createReferenceType.trim(),
          }
        : {}),

      ...(createReferencePublicId.trim()
        ? {
            referencePublicId: createReferencePublicId.trim(),
          }
        : {}),
    };

    try {
      await createCase.mutateAsync(request);

      setIsCreateDialogOpen(false);

      resetCreateForm();
    } catch {
      // Preserve entered values so the administrator can retry.
      // The mutation error is displayed inside the dialog.
    }
  };

  // ---------------------------------------------------------------------------
  // Event Handlers
  // ---------------------------------------------------------------------------

  /**
   * Refresh the support case collection.
   */
  const handleRefresh = (): void => {
    void supportCasesQuery.refetch();
  };

  /**
   * Reset search and all selected filters.
   */
  const handleResetFilters = (): void => {
    setSearchTerm('');
    setStatusFilter('');
    setPriorityFilter('');
    setCategoryFilter('');
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <>
      <section
        className={[
          'space-y-6',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-labelledby="admin-support-cases-heading"
      >
        {/* ----------------------------------------------------------------- */}
        {/* Page Header                                                       */}
        {/* ----------------------------------------------------------------- */}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1">
            <h1
              id="admin-support-cases-heading"
              className="text-xl font-semibold text-[var(--foreground)]"
            >
              Support Cases
            </h1>

            <p className="text-sm text-[var(--foreground-secondary)]">
              Review, search, create, and manage support cases.
            </p>

            {lastUpdatedAt ? (
              <p className="text-xs text-[var(--foreground-secondary)]">
                Last updated:{' '}
                <time dateTime={lastUpdatedAt.toISOString()}>
                  {formatAdminSupportDateTime(lastUpdatedAt)}
                </time>
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {actions}

            <Button
              type="button"
              variant="primary"
              size="sm"
              leadingIcon={
                <Plus
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              }
              onClick={handleOpenCreateDialog}
            >
              Create case
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              leadingIcon={
                <RefreshCw
                  className={
                    isFetching
                      ? 'h-4 w-4 animate-spin'
                      : 'h-4 w-4'
                  }
                  aria-hidden="true"
                />
              }
              loading={isFetching}
              disabled={isFetching}
              onClick={handleRefresh}
            >
              Refresh
            </Button>
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Search and Filters                                                */}
        {/* ----------------------------------------------------------------- */}

        <div className="space-y-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
          {/* Search */}

          <AdminSupportCaseSearch
            id="admin-support-case-search"
            value={searchTerm}
            onChange={setSearchTerm}
            label="Search cases"
            placeholder="Search subject, case ID, requester or reference..."
            disabled={isInitialLoading}
          />

          {/* Filters */}

          <AdminSupportCaseFilters
            status={statusFilter}
            priority={priorityFilter}
            category={categoryFilter}
            onStatusChange={setStatusFilter}
            onPriorityChange={setPriorityFilter}
            onCategoryChange={setCategoryFilter}
            onReset={handleResetFilters}
            disabled={isInitialLoading}
          />

          {/* Filter Summary */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
            <p
              className="text-sm text-[var(--foreground-secondary)]"
              aria-live="polite"
            >
              Showing{' '}
              <span className="font-medium text-[var(--foreground)]">
                {filteredCases.length}
              </span>{' '}
              of{' '}
              <span className="font-medium text-[var(--foreground)]">
                {cases.length}
              </span>{' '}
              support cases
            </p>

            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
                disabled={isInitialLoading}
              >
                Clear filters
              </Button>
            ) : null}
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Background Refresh Notice                                        */}
        {/* ----------------------------------------------------------------- */}

        {isFetching && !isInitialLoading ? (
          <p
            className="text-xs text-[var(--foreground-secondary)]"
            role="status"
          >
            Refreshing support cases…
          </p>
        ) : null}

        {/* ----------------------------------------------------------------- */}
        {/* Background Refresh Error                                         */}
        {/* ----------------------------------------------------------------- */}

        {isBackgroundError ? (
          <div
            role="status"
            className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-[var(--foreground)]"
          >
            The latest refresh failed. Previously loaded cases are still
            displayed.
          </div>
        ) : null}

        {/* ----------------------------------------------------------------- */}
        {/* Initial Query Error                                               */}
        {/* ----------------------------------------------------------------- */}

        {isInitialError ? (
          <AdminSupportCaseTable
            cases={EMPTY_SUPPORT_CASES}
            isError
            error={error}
            onRetry={handleRefresh}
            onSelectCase={onSelectCase}
          />
        ) : (
          /* ---------------------------------------------------------------- */
          /* Case Directory                                                   */
          /* ---------------------------------------------------------------- */

          <AdminSupportCaseTable
            cases={filteredCases}
            isLoading={isInitialLoading}
            onSelectCase={onSelectCase}
            emptyMessage={
              hasActiveFilters
                ? 'No support cases match your search and selected filters.'
                : hasCases
                  ? 'No support cases match the current criteria.'
                  : 'There are currently no support cases to display.'
            }
          />
        )}
      </section>

      {/* ------------------------------------------------------------------- */}
      {/* Create Support Case Dialog                                          */}
      {/* ------------------------------------------------------------------- */}

      <Dialog
        open={isCreateDialogOpen}
        onOpenChange={handleCreateDialogChange}
        title="Create Support Case"
        description="Provide the details needed to open a new support case."
        size="lg"
        closeOnBackdropClick={!isCreatingCase}
        closeOnEscape={!isCreatingCase}
        showCloseButton={!isCreatingCase}
        footer={
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={isCreatingCase}
              onClick={() => handleCreateDialogChange(false)}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              form="admin-support-create-case-form"
              variant="primary"
              loading={isCreatingCase}
              disabled={isCreatingCase}
            >
              Create case
            </Button>
          </div>
        }
      >
        <form
          id="admin-support-create-case-form"
          onSubmit={handleCreateCase}
          className="space-y-4"
        >
          {/* Subject */}

          <Input
            label="Subject"
            value={createSubject}
            onChange={(event) =>
              setCreateSubject(event.target.value)
            }
            placeholder="Enter the support case subject"
            maxLength={200}
            required
            disabled={isCreatingCase}
          />

          {/* Priority and Category */}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Select
              label="Priority"
              value={createPriority}
              onChange={(event) =>
                setCreatePriority(
                  event.target.value as
                    | AdminSupportCasePriority
                    | '',
                )
              }
              options={CREATE_PRIORITY_OPTIONS}
              required
              disabled={isCreatingCase}
            />

            <Select
              label="Category"
              value={createCategory}
              onChange={(event) =>
                setCreateCategory(
                  event.target.value as
                    | AdminSupportCaseCategory
                    | '',
                )
              }
              options={CREATE_CATEGORY_OPTIONS}
              required
              disabled={isCreatingCase}
            />
          </div>

          {/* Description */}

          <Textarea
            label="Description"
            value={createDescription}
            onChange={(event) =>
              setCreateDescription(event.target.value)
            }
            placeholder="Describe the issue or support request..."
            rows={4}
            disabled={isCreatingCase}
          />

          {/* Optional Reference */}

          <div className="space-y-3 rounded-lg border border-[var(--border)] p-4">
            <div>
              <h3 className="text-sm font-medium text-[var(--foreground)]">
                Reference details
              </h3>

              <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                Optionally associate this case with an existing record.
              </p>
            </div>

            <Input
              label="Reference type"
              value={createReferenceType}
              onChange={(event) =>
                setCreateReferenceType(event.target.value)
              }
              placeholder="Enter the reference type"
              disabled={isCreatingCase}
            />

            <Input
              label="Reference public ID"
              value={createReferencePublicId}
              onChange={(event) =>
                setCreateReferencePublicId(event.target.value)
              }
              placeholder="Enter the reference public ID"
              disabled={isCreatingCase}
            />
          </div>

          {/* Validation Error */}

          {createValidationError ? (
            <p
              role="alert"
              className="text-sm text-red-600"
            >
              {createValidationError}
            </p>
          ) : null}

          {/* Mutation Error */}

          {createCase.isError ? (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/5 px-3 py-2 text-sm text-red-600"
            >
              {createCase.error?.message ??
                'The support case could not be created. Please try again.'}
            </p>
          ) : null}
        </form>
      </Dialog>
    </>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportCasesPage;
