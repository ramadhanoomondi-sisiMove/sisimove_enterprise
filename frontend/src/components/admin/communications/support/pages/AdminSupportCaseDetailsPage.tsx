
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Details Page
// -----------------------------------------------------------------------------
//
// Displays and manages an individual Support Case.
//
// Responsibilities:
//
// - Retrieve a Support Case using its public ID.
// - Display loading, error, and background-refresh states.
// - Present case metadata and lifecycle information.
// - Manage case assignment and unassignment.
// - Change case priority and category.
// - Execute supported case lifecycle transitions.
// - Resolve, close, and cancel support cases.
// - Display resolution information when available.
// - Reflect mutation loading and error states.
// - Delegate navigation and additional page actions to the parent.
//
// Data ownership:
//
// - useAdminSupportCase retrieves the Support Case.
// - useAdminSupportCaseMutations manages case-level mutations.
// - React Query manages server state and cache invalidation.
// - The parent supplies available actions and administrator options.
// - The parent route handles navigation.
//
// Important:
//
// - The backend remains authoritative for permissions and lifecycle rules.
// - Resolution options must be supplied from confirmed backend values.
// - Assignment options must come from the application's administrator source.
// - Child-resource mutations remain in their dedicated workflows.
//
// -----------------------------------------------------------------------------

// =============================================================================
// Dependencies
// =============================================================================

import {
  useState,
  type ReactNode,
} from 'react';

import {
  ArrowLeft,
  RefreshCw,
} from 'lucide-react';

// =============================================================================
// UI
// =============================================================================

import {
  Button,
  Select,
  type SelectOption,
} from '@/components/ui';

// =============================================================================
// Support Models
// =============================================================================

import {
  AdminSupportCaseCategory,
  AdminSupportCasePriority,
} from '@/features/admin/communications/support';

import type {
  AdminSupportCaseCategory as AdminSupportCaseCategoryType,
  AdminSupportCasePriority as AdminSupportCasePriorityType,
} from '@/features/admin/communications/support';

// =============================================================================
// Support Hooks
// =============================================================================

import {
  useAdminSupportCase,
  useAdminSupportCaseMutations,
} from '@/features/admin/communications/support';

// =============================================================================
// Support Case Components
// =============================================================================

import {
  AdminSupportCaseActions,
  type AdminSupportCaseAction,
  type AdminSupportCaseActionsAvailability,
} from '@/components/admin/communications/support/cases';

import {
  AdminSupportCaseAssignment,
} from '@/components/admin/communications/support/cases';

import {
  AdminSupportCaseDetails,
  AdminSupportCaseHeader,
  AdminSupportCaseTimeline,
} from '@/components/admin/communications/support/cases';

// =============================================================================
// Resolution Components
// =============================================================================

import {
  AdminSupportResolutionForm,
  AdminSupportResolutionPanel,
} from '@/components/admin/communications/support/resolutions';

// =============================================================================
// Shared Components
// =============================================================================

import {
  AdminSupportErrorState,
  AdminSupportLoadingState,
} from '@/components/admin/communications/support/shared';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportCaseDetailsPageProps {
  /** Public ID of the case to retrieve. */
  supportCasePublicId: string;

  /** Called when the administrator returns to the case directory. */
  onBack?: () => void;

  /** Optional page-level actions supplied by the parent. */
  actions?: ReactNode;

  /**
   * Lifecycle actions available to the current administrator.
   *
   * Availability is supplied by the parent rather than inferred from
   * assumptions about backend permissions or lifecycle transitions.
   */
  availableActions?: AdminSupportCaseActionsAvailability;

  /**
   * Administrator options used by the assignment workflow.
   *
   * Supply these from the application's administrator directory.
   * When omitted, the assignment section is not rendered.
   */
  assigneeOptions?: SelectOption[];

  /**
   * Confirmed resolution types accepted by the backend.
   *
   * Supply the exact supported values from the backend contract.
   */
  resolutionTypeOptions?: SelectOption[];

  /** Whether the current administrator can change case classification. */
  canUpdateClassification?: boolean;

  /** Additional page container classes. */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const CASE_PRIORITY_OPTIONS: SelectOption[] =
  Object.values(AdminSupportCasePriority).map((priority) => ({
    value: priority,
    label: priority.charAt(0) + priority.slice(1).toLowerCase(),
  }));

const CASE_CATEGORY_OPTIONS: SelectOption[] =
  Object.values(AdminSupportCaseCategory).map((category) => ({
    value: category,
    label: category
      .toLowerCase()
      .replace(/_/g, ' ')
      .replace(/\b\w/g, (character) => character.toUpperCase()),
  }));

// =============================================================================
// Helpers
// =============================================================================

/**
 * Converts an unknown mutation error into a displayable message.
 */
function getMutationErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'The operation could not be completed. Please try again.';
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportCaseDetailsPage({
  supportCasePublicId,
  onBack,
  actions,
  availableActions,
  assigneeOptions,
  resolutionTypeOptions = [],
  canUpdateClassification = false,
  className,
}: AdminSupportCaseDetailsPageProps) {
  // ===========================================================================
  // Queries
  // ===========================================================================

  const supportCaseQuery = useAdminSupportCase(
    supportCasePublicId,
  );

  // ===========================================================================
  // Case Mutations
  // ===========================================================================

  const {
    assignCase,
    unassignCase,
    changePriority,
    changeCategory,
    startCase,
    waitForMember,
    waitForInternalAction,
    resolveCase,
    closeCase,
    cancelCase,
  } = useAdminSupportCaseMutations();

  // ===========================================================================
  // Local State
  // ===========================================================================

  const [pendingAction, setPendingAction] =
    useState<AdminSupportCaseAction | null>(null);

  const [actionError, setActionError] =
    useState<string | null>(null);

  const [showResolutionForm, setShowResolutionForm] =
    useState(false);

  // ===========================================================================
  // Query State
  // ===========================================================================

  const supportCase = supportCaseQuery.data;

  const isLoading = supportCaseQuery.isLoading;

  const isError = supportCaseQuery.isError;

  const isFetching = supportCaseQuery.isFetching;

  const error = supportCaseQuery.error;

  const hasLoadedData = supportCase !== undefined;

  const isInitialLoading =
    isLoading && !hasLoadedData;

  const isInitialError =
    isError && !hasLoadedData;

  const isBackgroundError =
    isError && hasLoadedData;

  // ===========================================================================
  // Mutation State
  // ===========================================================================

  const isAnyMutationPending =
    assignCase.isPending ||
    unassignCase.isPending ||
    changePriority.isPending ||
    changeCategory.isPending ||
    startCase.isPending ||
    waitForMember.isPending ||
    waitForInternalAction.isPending ||
    resolveCase.isPending ||
    closeCase.isPending ||
    cancelCase.isPending;

  const assignmentError =
    assignCase.error ?? unassignCase.error;

  const classificationError =
    changePriority.error ?? changeCategory.error;

  const resolutionError =
    resolveCase.error;

  // ===========================================================================
  // Event Handlers
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Refresh Support Case
  // ---------------------------------------------------------------------------

  /**
   * Refreshes the current Support Case.
   */
  const handleRefresh = (): void => {
    void supportCaseQuery.refetch();
  };

  // ---------------------------------------------------------------------------
  // Execute Lifecycle Action
  // ---------------------------------------------------------------------------

  /**
   * Executes the selected Support Case lifecycle action.
   *
   * The available action configuration is supplied by the parent.
   * The backend remains responsible for validating the transition.
   */
  const handleCaseAction = async (
    action: AdminSupportCaseAction,
  ): Promise<void> => {
    if (!supportCase || isAnyMutationPending) {
      return;
    }

    // Resolution requires the administrator to provide the confirmed
    // resolution type and summary before submitting the mutation.
    if (action === 'resolve') {
      if (resolutionTypeOptions.length === 0) {
        setActionError(
          'Resolution types have not been configured.',
        );
        return;
      }

      setActionError(null);
      setShowResolutionForm(true);
      return;
    }

    setActionError(null);
    setPendingAction(action);

    try {
      switch (action) {
        case 'start':
          await startCase.mutateAsync(
            supportCasePublicId,
          );
          break;

        case 'wait-for-member':
          await waitForMember.mutateAsync(
            supportCasePublicId,
          );
          break;

        case 'wait-for-internal-action':
          await waitForInternalAction.mutateAsync(
            supportCasePublicId,
          );
          break;

        case 'close':
          await closeCase.mutateAsync({
            supportCasePublicId,
          });
          break;

        case 'cancel':
          await cancelCase.mutateAsync({
            supportCasePublicId,
          });
          break;
      }
    } catch (mutationError) {
      setActionError(
        getMutationErrorMessage(mutationError),
      );
    } finally {
      setPendingAction(null);
    }
  };

  // ---------------------------------------------------------------------------
  // Assign Support Case
  // ---------------------------------------------------------------------------

  /**
   * Assigns the current Support Case to the selected administrator.
   */
  const handleAssign = async (
    assignedToPublicId: string,
  ): Promise<void> => {
    if (!assignedToPublicId.trim() || isAnyMutationPending) {
      return;
    }

    try {
      await assignCase.mutateAsync({
        supportCasePublicId,
        request: {
          assignedToPublicId,
        },
      });
    } catch {
      // The mutation error is displayed by the assignment component.
    }
  };

  // ---------------------------------------------------------------------------
  // Unassign Support Case
  // ---------------------------------------------------------------------------

  /**
   * Removes the current Support Case assignment.
   */
  const handleUnassign = async (): Promise<void> => {
    if (isAnyMutationPending) {
      return;
    }

    try {
      await unassignCase.mutateAsync(
        supportCasePublicId,
      );
    } catch {
      // The mutation error is displayed by the assignment component.
    }
  };

  // ---------------------------------------------------------------------------
  // Change Priority
  // ---------------------------------------------------------------------------

  /**
   * Updates the Support Case priority.
   */
  const handlePriorityChange = async (
    value: string,
  ): Promise<void> => {
    if (isAnyMutationPending) {
      return;
    }

    try {
      await changePriority.mutateAsync({
        supportCasePublicId,
        request: {
          priority: value as AdminSupportCasePriorityType,
        },
      });
    } catch {
      // The mutation error is displayed in the classification section.
    }
  };

  // ---------------------------------------------------------------------------
  // Change Category
  // ---------------------------------------------------------------------------

  /**
   * Updates the Support Case category.
   */
  const handleCategoryChange = async (
    value: string,
  ): Promise<void> => {
    if (isAnyMutationPending) {
      return;
    }

    try {
      await changeCategory.mutateAsync({
        supportCasePublicId,
        request: {
          category: value as AdminSupportCaseCategoryType,
        },
      });
    } catch {
      // The mutation error is displayed in the classification section.
    }
  };

  // ---------------------------------------------------------------------------
  // Resolve Support Case
  // ---------------------------------------------------------------------------

  /**
   * Resolves the Support Case using the supplied resolution information.
   *
   * The backend request contract uses resolutionType and
   * resolutionSummary. The authenticated identity supplies the resolver.
   */
  const handleResolve = async (values: {
    type: string;
    summary: string;
  }): Promise<void> => {
    if (isAnyMutationPending) {
      return;
    }

    try {
      await resolveCase.mutateAsync({
        supportCasePublicId,
        request: {
          resolutionType: values.type,
          resolutionSummary: values.summary,
        },
      });

      setShowResolutionForm(false);
      setActionError(null);
    } catch (mutationError) {
      setActionError(
        getMutationErrorMessage(mutationError),
      );

      throw mutationError;
    }
  };

  // ---------------------------------------------------------------------------
  // Cancel Resolution Form
  // ---------------------------------------------------------------------------

  const handleCancelResolution = (): void => {
    if (resolveCase.isPending) {
      return;
    }

    setShowResolutionForm(false);
    setActionError(null);
    resolveCase.reset();
  };

  // ===========================================================================
  // Loading State
  // ===========================================================================

  if (isInitialLoading) {
    return (
      <section
        className={[
          'space-y-6',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label="Loading support case"
        aria-busy="true"
      >
        {onBack ? (
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              leadingIcon={
                <ArrowLeft
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              }
              onClick={onBack}
            >
              Back to cases
            </Button>
          </div>
        ) : null}

        <AdminSupportLoadingState
          variant="skeleton"
          rows={7}
          label="Loading support case details"
        />
      </section>
    );
  }

  // ===========================================================================
  // Initial Error State
  // ===========================================================================

  if (isInitialError || !supportCase) {
    return (
      <section
        className={[
          'space-y-5',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label="Support case unavailable"
      >
        {onBack ? (
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              leadingIcon={
                <ArrowLeft
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              }
              onClick={onBack}
            >
              Back to cases
            </Button>
          </div>
        ) : null}

        <AdminSupportErrorState
          title="Unable to load support case"
          description={
            error?.message ??
            'The requested support case could not be found or is currently unavailable.'
          }
          retryAction={{
            label: 'Try again',
            onClick: handleRefresh,
          }}
        />
      </section>
    );
  }

  // ===========================================================================
  // Derived State
  // ===========================================================================

  const resolution = supportCase.resolution ?? null;

  /**
   * The parent determines which lifecycle actions are available.
   *
   * Resolution is additionally withheld until confirmed resolution options
   * have been supplied.
   */
  const effectiveAvailableActions: AdminSupportCaseActionsAvailability = {
    ...availableActions,
    resolve:
      Boolean(availableActions?.resolve) &&
      resolutionTypeOptions.length > 0,
  };

  // ===========================================================================
  // Render
  // ===========================================================================

  return (
    <section
      className={[
        'space-y-6',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-labelledby="admin-support-case-details-heading"
    >
      {/* ------------------------------------------------------------------- */}
      {/* Page Navigation                                                     */}
      {/* ------------------------------------------------------------------- */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {onBack ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              leadingIcon={
                <ArrowLeft
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              }
              onClick={onBack}
            >
              Back to cases
            </Button>
          ) : null}

          <span className="truncate text-xs text-[var(--foreground-secondary)]">
            Case ID: {supportCase.publicId}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {actions}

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

      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Error                                            */}
      {/* ------------------------------------------------------------------- */}

      {isBackgroundError ? (
        <div
          role="alert"
          className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-[var(--foreground)]"
        >
          The latest refresh failed. Previously loaded case information
          is still displayed.
        </div>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Background Refresh Notice                                           */}
      {/* ------------------------------------------------------------------- */}

      {isFetching && !isInitialLoading ? (
        <p
          className="text-xs text-[var(--foreground-secondary)]"
          role="status"
        >
          Updating case information…
        </p>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Case Header                                                         */}
      {/* ------------------------------------------------------------------- */}

      <AdminSupportCaseHeader
        supportCase={supportCase}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Case Lifecycle Actions                                              */}
      {/* ------------------------------------------------------------------- */}

      <AdminSupportCaseActions
        availableActions={effectiveAvailableActions}
        pendingAction={pendingAction}
        onAction={(action) => {
          void handleCaseAction(action);
        }}
        disabled={isAnyMutationPending}
        error={actionError ?? undefined}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Assignment                                                          */}
      {/* ------------------------------------------------------------------- */}

      {assigneeOptions !== undefined ? (
        <AdminSupportCaseAssignment
          key={`${supportCase.publicId}:${supportCase.assignedToPublicId ?? 'unassigned'}`}
          assignedToPublicId={supportCase.assignedToPublicId}
          assigneeOptions={assigneeOptions}
          onAssign={(publicId) => {
            void handleAssign(publicId);
          }}
          onUnassign={() => {
            void handleUnassign();
          }}
          isAssigning={assignCase.isPending}
          isUnassigning={unassignCase.isPending}
          disabled={isAnyMutationPending}
          error={
            assignmentError
              ? getMutationErrorMessage(assignmentError)
              : undefined
          }
        />
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Case Classification                                                 */}
      {/* ------------------------------------------------------------------- */}

      {canUpdateClassification ? (
        <section
          aria-labelledby="support-case-classification-heading"
          className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
        >
          <div className="mb-4">
            <h2
              id="support-case-classification-heading"
              className="text-sm font-semibold text-[var(--foreground)]"
            >
              Case classification
            </h2>

            <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
              Update the operational priority or support category.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Select
              label="Priority"
              value={supportCase.priority}
              options={CASE_PRIORITY_OPTIONS}
              disabled={isAnyMutationPending}
              onChange={(event) => {
                void handlePriorityChange(event.target.value);
              }}
              fullWidth
            />

            <Select
              label="Category"
              value={supportCase.category}
              options={CASE_CATEGORY_OPTIONS}
              disabled={isAnyMutationPending}
              onChange={(event) => {
                void handleCategoryChange(event.target.value);
              }}
              fullWidth
            />
          </div>

          {classificationError ? (
            <p
              role="alert"
              className="mt-3 text-sm text-red-600"
            >
              {getMutationErrorMessage(classificationError)}
            </p>
          ) : null}
        </section>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Resolution Form                                                     */}
      {/* ------------------------------------------------------------------- */}

      {showResolutionForm ? (
        <section
          aria-labelledby="support-case-resolution-form-heading"
          className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="support-case-resolution-form-heading"
                className="text-sm font-semibold text-[var(--foreground)]"
              >
                Resolve support case
              </h2>

              <p className="mt-1 text-xs text-[var(--foreground-secondary)]">
                Record the resolution type and outcome summary.
              </p>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={resolveCase.isPending}
              onClick={handleCancelResolution}
            >
              Cancel
            </Button>
          </div>

          <AdminSupportResolutionForm
            resolutionTypeOptions={resolutionTypeOptions}
            onSubmit={handleResolve}
            isSubmitting={resolveCase.isPending}
            disabled={isAnyMutationPending && !resolveCase.isPending}
            error={
              actionError ??
              (resolutionError
                ? getMutationErrorMessage(resolutionError)
                : undefined)
            }
          />
        </section>
      ) : null}

      {/* ------------------------------------------------------------------- */}
      {/* Case Details                                                        */}
      {/* ------------------------------------------------------------------- */}

      <AdminSupportCaseDetails
        supportCase={supportCase}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Case Lifecycle Timeline                                             */}
      {/* ------------------------------------------------------------------- */}

      <AdminSupportCaseTimeline
        supportCase={supportCase}
      />

      {/* ------------------------------------------------------------------- */}
      {/* Case Resolution                                                     */}
      {/* ------------------------------------------------------------------- */}

      <AdminSupportResolutionPanel
        resolution={resolution}
        description="Review the recorded outcome and resolution details for this support case."
      />
    </section>
  );
}

// =============================================================================
// Default Export
// =============================================================================

export default AdminSupportCaseDetailsPage;
