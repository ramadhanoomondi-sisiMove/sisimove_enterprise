
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Query Keys
 * -----------------------------------------------------------------------------
 *
 * Centralized React Query query-key definitions for Admin Support.
 *
 * Responsibilities:
 *
 * - Define stable query keys for support case collections.
 * - Define query keys for individual support cases.
 * - Define query keys for filtered support case collections.
 * - Define query keys for support case child resources.
 * - Support targeted cache invalidation after mutations.
 *
 * Query-key hierarchy:
 *
 * adminSupport
 *   ├── cases
 *   │    ├── lists
 *   │    ├── list filters
 *   │    └── details
 *   └── case resources
 *        ├── participants
 *        ├── messages
 *        ├── notes
 *        ├── evidence
 *        └── resolution
 *
 * -------------------------------------------------------------------------- */

// =============================================================================
// Admin Support Query Keys
// =============================================================================

export const adminSupportQueryKeys = {
  // ---------------------------------------------------------------------------
  // Root
  // ---------------------------------------------------------------------------

  /**
   * Root key for all Admin Support queries.
   */
  all: ['admin-support'] as const,

  // ---------------------------------------------------------------------------
  // Support Cases
  // ---------------------------------------------------------------------------

  cases: {
    /**
     * Root key for all support case queries.
     */
    all: ['admin-support', 'cases'] as const,

    /**
     * Root key for support case collection queries.
     */
    lists: () => ['admin-support', 'cases', 'list'] as const,

    /**
     * All support cases.
     */
    list: () =>
      ['admin-support', 'cases', 'list', 'all'] as const,

    /**
     * Support cases belonging to a requester.
     */
    byRequester: (requesterPublicId: string) =>
      [
        'admin-support',
        'cases',
        'list',
        'requester',
        requesterPublicId,
      ] as const,

    /**
     * Support cases assigned to a specific member.
     */
    byAssignee: (assignedToPublicId: string) =>
      [
        'admin-support',
        'cases',
        'list',
        'assignee',
        assignedToPublicId,
      ] as const,

    /**
     * Support cases associated with a reference.
     */
    byReference: (
      referenceType: string,
      referencePublicId: string,
    ) =>
      [
        'admin-support',
        'cases',
        'list',
        'reference',
        referenceType,
        referencePublicId,
      ] as const,

    /**
     * Support cases filtered by status.
     */
    byStatus: (status: string) =>
      [
        'admin-support',
        'cases',
        'list',
        'status',
        status,
      ] as const,

    /**
     * Support cases filtered by category.
     */
    byCategory: (category: string) =>
      [
        'admin-support',
        'cases',
        'list',
        'category',
        category,
      ] as const,

    /**
     * Support cases filtered by priority.
     */
    byPriority: (priority: string) =>
      [
        'admin-support',
        'cases',
        'list',
        'priority',
        priority,
      ] as const,

    /**
     * Root key for individual support case queries.
     */
    details: () =>
      ['admin-support', 'cases', 'detail'] as const,

    /**
     * Individual support case.
     */
    detail: (supportCasePublicId: string) =>
      [
        'admin-support',
        'cases',
        'detail',
        supportCasePublicId,
      ] as const,
  },

  // ---------------------------------------------------------------------------
  // Support Case Participants
  // ---------------------------------------------------------------------------

  participants: {
    all: (supportCasePublicId: string) =>
      [
        'admin-support',
        'cases',
        supportCasePublicId,
        'participants',
      ] as const,
  },

  // ---------------------------------------------------------------------------
  // Support Case Messages
  // ---------------------------------------------------------------------------

  messages: {
    all: (supportCasePublicId: string) =>
      [
        'admin-support',
        'cases',
        supportCasePublicId,
        'messages',
      ] as const,
  },

  // ---------------------------------------------------------------------------
  // Support Case Notes
  // ---------------------------------------------------------------------------

  notes: {
    all: (supportCasePublicId: string) =>
      [
        'admin-support',
        'cases',
        supportCasePublicId,
        'notes',
      ] as const,
  },

  // ---------------------------------------------------------------------------
  // Support Case Evidence
  // ---------------------------------------------------------------------------

  evidence: {
    all: (supportCasePublicId: string) =>
      [
        'admin-support',
        'cases',
        supportCasePublicId,
        'evidence',
      ] as const,
  },

  // ---------------------------------------------------------------------------
  // Support Case Resolution
  // ---------------------------------------------------------------------------

  resolutions: {
    byCase: (supportCasePublicId: string) =>
      [
        'admin-support',
        'cases',
        supportCasePublicId,
        'resolution',
      ] as const,
  },
} as const;
