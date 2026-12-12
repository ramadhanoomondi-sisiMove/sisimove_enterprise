
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Case Mutations Hook
 * -----------------------------------------------------------------------------
 *
 * React Query mutations for Support Case aggregate operations.
 *
 * Responsibilities:
 *
 * - Create support cases.
 * - Create support cases linked to journeys.
 * - Assign and unassign support cases.
 * - Change support case priority and category.
 * - Execute support case lifecycle transitions.
 * - Resolve, close, and cancel support cases.
 * - Invalidate Support queries after successful mutations.
 *
 * Important:
 *
 * - All operations use the central Admin Support API facade.
 * - Request types are inferred directly from API adapter signatures.
 * - Successful mutations invalidate the Support query hierarchy.
 *
 * -------------------------------------------------------------------------- */

'use client';

// =============================================================================
// Dependencies
// =============================================================================

import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

// =============================================================================
// API
// =============================================================================

import {
  adminSupportApiFacade,
} from '../../api/admin-support.api-facade';

// =============================================================================
// Query Keys
// =============================================================================

import {
  adminSupportQueryKeys,
} from '../../api/admin-support.query-keys';

// =============================================================================
// Mutation Variable Contracts
// =============================================================================

/**
 * Request type for creating a support case.
 */
type CreateSupportCaseVariables =
  Parameters<typeof adminSupportApiFacade.cases.create>[0];

/**
 * Request type for creating a journey support case.
 */
type CreateJourneySupportCaseRequest =
  Parameters<typeof adminSupportApiFacade.cases.createForJourney>[1];

/**
 * Request type for assigning a support case.
 */
type AssignSupportCaseRequest =
  Parameters<typeof adminSupportApiFacade.cases.assign>[1];

/**
 * Request type for changing support case priority.
 */
type ChangeSupportCasePriorityRequest =
  Parameters<typeof adminSupportApiFacade.cases.changePriority>[1];

/**
 * Request type for changing support case category.
 */
type ChangeSupportCaseCategoryRequest =
  Parameters<typeof adminSupportApiFacade.cases.changeCategory>[1];

/**
 * Request type for resolving a support case.
 */
type ResolveSupportCaseRequest =
  Parameters<typeof adminSupportApiFacade.cases.resolve>[1];

/**
 * Request type for closing a support case.
 */
type CloseSupportCaseRequest =
  Parameters<typeof adminSupportApiFacade.cases.close>[1];

/**
 * Request type for cancelling a support case.
 */
type CancelSupportCaseRequest =
  Parameters<typeof adminSupportApiFacade.cases.cancel>[1];

// =============================================================================
// Admin Support Case Mutations Hook
// =============================================================================

/**
 * Provides mutations for Support Case aggregate operations.
 *
 * @returns Support Case mutation objects.
 */
export function useAdminSupportCaseMutations() {
  // ---------------------------------------------------------------------------
  // Query Client
  // ---------------------------------------------------------------------------

  const queryClient = useQueryClient();

  // ---------------------------------------------------------------------------
  // Cache Invalidation
  // ---------------------------------------------------------------------------

  /**
   * Invalidates all Support queries after a successful mutation.
   *
   * This refreshes affected case collections, case details, and child
   * resources such as participants, messages, notes, evidence, and resolution.
   */
  const invalidateSupportQueries = () =>
    queryClient.invalidateQueries({
      queryKey: adminSupportQueryKeys.all,
    });

  // ===========================================================================
  // Case Creation
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Create Support Case
  // ---------------------------------------------------------------------------

  const createCaseMutation = useMutation({
    mutationFn: (request: CreateSupportCaseVariables) =>
      adminSupportApiFacade.cases.create(request),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Create Journey Support Case
  // ---------------------------------------------------------------------------

  const createForJourneyMutation = useMutation({
    mutationFn: ({
      journeyPublicId,
      request,
    }: {
      journeyPublicId: string;
      request: CreateJourneySupportCaseRequest;
    }) =>
      adminSupportApiFacade.cases.createForJourney(
        journeyPublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Case Assignment
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Assign Support Case
  // ---------------------------------------------------------------------------

  const assignCaseMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: AssignSupportCaseRequest;
    }) =>
      adminSupportApiFacade.cases.assign(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Unassign Support Case
  // ---------------------------------------------------------------------------

  const unassignCaseMutation = useMutation({
    mutationFn: (supportCasePublicId: string) =>
      adminSupportApiFacade.cases.unassign(
        supportCasePublicId,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Case Classification
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Change Priority
  // ---------------------------------------------------------------------------

  const changePriorityMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: ChangeSupportCasePriorityRequest;
    }) =>
      adminSupportApiFacade.cases.changePriority(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Change Category
  // ---------------------------------------------------------------------------

  const changeCategoryMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: ChangeSupportCaseCategoryRequest;
    }) =>
      adminSupportApiFacade.cases.changeCategory(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Case Lifecycle
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Start Support Case
  // ---------------------------------------------------------------------------

  const startCaseMutation = useMutation({
    mutationFn: (supportCasePublicId: string) =>
      adminSupportApiFacade.cases.start(
        supportCasePublicId,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Wait For Member
  // ---------------------------------------------------------------------------

  const waitForMemberMutation = useMutation({
    mutationFn: (supportCasePublicId: string) =>
      adminSupportApiFacade.cases.waitForMember(
        supportCasePublicId,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Wait For Internal Action
  // ---------------------------------------------------------------------------

  const waitForInternalActionMutation = useMutation({
    mutationFn: (supportCasePublicId: string) =>
      adminSupportApiFacade.cases.waitForInternalAction(
        supportCasePublicId,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Case Resolution
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // Resolve Support Case
  // ---------------------------------------------------------------------------

  const resolveCaseMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request: ResolveSupportCaseRequest;
    }) =>
      adminSupportApiFacade.cases.resolve(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Close Support Case
  // ---------------------------------------------------------------------------

  const closeCaseMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request?: CloseSupportCaseRequest;
    }) =>
      adminSupportApiFacade.cases.close(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ---------------------------------------------------------------------------
  // Cancel Support Case
  // ---------------------------------------------------------------------------

  const cancelCaseMutation = useMutation({
    mutationFn: ({
      supportCasePublicId,
      request,
    }: {
      supportCasePublicId: string;
      request?: CancelSupportCaseRequest;
    }) =>
      adminSupportApiFacade.cases.cancel(
        supportCasePublicId,
        request,
      ),

    onSuccess: invalidateSupportQueries,
  });

  // ===========================================================================
  // Return
  // ===========================================================================

  return {
    // Case creation
    createCase: createCaseMutation,
    createForJourney: createForJourneyMutation,

    // Assignment
    assignCase: assignCaseMutation,
    unassignCase: unassignCaseMutation,

    // Classification
    changePriority: changePriorityMutation,
    changeCategory: changeCategoryMutation,

    // Lifecycle
    startCase: startCaseMutation,
    waitForMember: waitForMemberMutation,
    waitForInternalAction: waitForInternalActionMutation,

    // Resolution and closure
    resolveCase: resolveCaseMutation,
    closeCase: closeCaseMutation,
    cancelCase: cancelCaseMutation,
  };
}
