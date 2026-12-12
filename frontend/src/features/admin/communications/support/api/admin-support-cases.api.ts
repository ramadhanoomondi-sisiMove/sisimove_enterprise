
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Cases API
 * -----------------------------------------------------------------------------
 *
 * HTTP adapter for Support Case collection, retrieval, creation, and
 * management operations.
 *
 * Responsibilities:
 *
 * - Retrieve Support Case collections.
 * - Retrieve individual Support Cases.
 * - Retrieve cases using supported backend filters.
 * - Create Support Cases.
 * - Create Support Cases associated with Journeys.
 * - Assign and unassign Support Cases.
 * - Change Support Case priority and category.
 * - Execute Support Case lifecycle actions.
 * - Convert backend response DTOs into frontend models.
 *
 * Architectural boundaries:
 *
 * - All HTTP requests use authenticatedApiClient.
 * - Endpoint paths come from admin-support.endpoints.ts.
 * - Backend response conversion belongs to AdminSupportCaseMapper.
 * - Request payloads follow the backend controller DTO contracts.
 * - Authentication tokens are never accessed by this adapter directly.
 *
 * -----------------------------------------------------------------------------
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS,
  ADMIN_SUPPORT_CASE_CREATION_ENDPOINTS,
  ADMIN_SUPPORT_CASE_ENDPOINTS,
} from './admin-support.endpoints';

import {
  AdminSupportCaseMapper,
} from '../mappers/admin-support-case.mapper';

import type {
  AdminSupportCase,
} from '../models/admin-support-case.model';

import type {
  AdminSupportCaseCategory,
  AdminSupportCasePriority,
  AdminSupportCaseStatus,
} from '../models/enums';

import type {
  AdminSupportCaseResponse,
} from '../types/admin-support-response.types';

// =============================================================================
// Request Contracts
// =============================================================================

/**
 * Request body for creating a Support Case.
 *
 * The requester is derived by the backend from the authenticated identity.
 */
export interface CreateAdminSupportCaseRequest {
  readonly priority: AdminSupportCasePriority;
  readonly category: AdminSupportCaseCategory;
  readonly subject: string;
  readonly description?: string;
  readonly referenceType?: string;
  readonly referencePublicId?: string;
}

/**
 * Request body for creating a Support Case associated with a Journey.
 *
 * The Journey public identifier is supplied through the endpoint path.
 * The requester is derived by the backend from the authenticated identity.
 */
export interface CreateAdminJourneySupportCaseRequest {
  readonly priority: AdminSupportCasePriority;
  readonly category: AdminSupportCaseCategory;
  readonly subject: string;
  readonly description?: string;
}

/**
 * Request body for assigning a Support Case.
 */
export interface AssignAdminSupportCaseRequest {
  readonly assignedToPublicId: string;
}

/**
 * Request body for changing Support Case priority.
 */
export interface ChangeAdminSupportCasePriorityRequest {
  readonly priority: AdminSupportCasePriority;
}

/**
 * Request body for changing Support Case category.
 */
export interface ChangeAdminSupportCaseCategoryRequest {
  readonly category: AdminSupportCaseCategory;
}

/**
 * Request body for resolving a Support Case through its lifecycle action.
 */
export interface ResolveAdminSupportCaseRequest {
  readonly resolutionType: string;
  readonly resolutionSummary: string;
  readonly resolvedAt?: string;
}

/**
 * Request body for closing a Support Case.
 */
export interface CloseAdminSupportCaseRequest {
  readonly closedAt?: string;
}

/**
 * Request body for cancelling a Support Case.
 */
export interface CancelAdminSupportCaseRequest {
  readonly cancelledAt?: string;
}

// =============================================================================
// API Adapter
// =============================================================================

/**
 * Support Case HTTP adapter.
 *
 * This class is responsible for communicating with the Support Cases
 * backend controller and mapping its responses into frontend models.
 */
export class AdminSupportCasesApi {
  // ===========================================================================
  // Collection Queries
  // ===========================================================================

  /**
   * Retrieve all Support Cases.
   *
   * GET /support-cases
   */
  public async getAll(): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.ALL,
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  /**
   * Retrieve Support Cases belonging to a requester.
   *
   * GET /support-cases/by-requester/:requesterPublicId
   */
  public async getByRequester(
    requesterPublicId: string,
  ): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_REQUESTER(requesterPublicId),
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  /**
   * Retrieve Support Cases assigned to a member.
   *
   * GET /support-cases/by-assignee/:assignedToPublicId
   */
  public async getByAssignee(
    assignedToPublicId: string,
  ): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_ASSIGNEE(assignedToPublicId),
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  /**
   * Retrieve Support Cases associated with a referenced resource.
   *
   * GET /support-cases/by-reference/:referenceType/:referencePublicId
   */
  public async getByReference(
    referenceType: string,
    referencePublicId: string,
  ): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_REFERENCE(
          referenceType,
          referencePublicId,
        ),
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  /**
   * Retrieve Support Cases by status.
   *
   * GET /support-cases/by-status/:status
   */
  public async getByStatus(
    status: AdminSupportCaseStatus,
  ): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_STATUS(status),
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  /**
   * Retrieve Support Cases by category.
   *
   * GET /support-cases/by-category/:category
   */
  public async getByCategory(
    category: AdminSupportCaseCategory,
  ): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_CATEGORY(category),
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  /**
   * Retrieve Support Cases by priority.
   *
   * GET /support-cases/by-priority/:priority
   */
  public async getByPriority(
    priority: AdminSupportCasePriority,
  ): Promise<AdminSupportCase[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse[]>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PRIORITY(priority),
      );

    return AdminSupportCaseMapper.toModels(response);
  }

  // ===========================================================================
  // Individual Case Queries
  // ===========================================================================

  /**
   * Retrieve one Support Case by its public identifier.
   *
   * GET /support-cases/:supportCasePublicId
   */
  public async getByPublicId(
    supportCasePublicId: string,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.get<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ENDPOINTS.BY_PUBLIC_ID(supportCasePublicId),
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  // ===========================================================================
  // Case Creation
  // ===========================================================================

  /**
   * Create a new Support Case.
   *
   * POST /support-cases
   *
   * The backend derives requesterPublicId from the authenticated identity.
   */
  public async create(
    request: CreateAdminSupportCaseRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_CREATION_ENDPOINTS.CREATE,
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Create a Support Case associated with a Journey.
   *
   * POST /support-cases/journeys/:journeyPublicId
   *
   * The backend derives requesterPublicId from the authenticated identity.
   */
  public async createForJourney(
    journeyPublicId: string,
    request: CreateAdminJourneySupportCaseRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_CREATION_ENDPOINTS.CREATE_FROM_JOURNEY(
          journeyPublicId,
        ),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  // ===========================================================================
  // Assignment
  // ===========================================================================

  /**
   * Assign a Support Case to a member.
   *
   * POST /support-cases/:supportCasePublicId/assign
   */
  public async assign(
    supportCasePublicId: string,
    request: AssignAdminSupportCaseRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.ASSIGN(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Remove the current assignment from a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/unassign
   *
   * The backend action does not require a request body.
   */
  public async unassign(
    supportCasePublicId: string,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.UNASSIGN(supportCasePublicId),
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  // ===========================================================================
  // Classification
  // ===========================================================================

  /**
   * Change Support Case priority.
   *
   * POST /support-cases/:supportCasePublicId/priority
   */
  public async changePriority(
    supportCasePublicId: string,
    request: ChangeAdminSupportCasePriorityRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.CHANGE_PRIORITY(
          supportCasePublicId,
        ),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Change Support Case category.
   *
   * POST /support-cases/:supportCasePublicId/category
   */
  public async changeCategory(
    supportCasePublicId: string,
    request: ChangeAdminSupportCaseCategoryRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.CHANGE_CATEGORY(
          supportCasePublicId,
        ),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  // ===========================================================================
  // Lifecycle Actions
  // ===========================================================================

  /**
   * Start working on a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/start
   */
  public async start(
    supportCasePublicId: string,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.START(supportCasePublicId),
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Mark a Support Case as waiting for the member.
   *
   * POST /support-cases/:supportCasePublicId/wait-for-member
   */
  public async waitForMember(
    supportCasePublicId: string,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.WAIT_FOR_MEMBER(
          supportCasePublicId,
        ),
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Mark a Support Case as waiting for an internal action.
   *
   * POST /support-cases/:supportCasePublicId/wait-for-internal-action
   */
  public async waitForInternalAction(
    supportCasePublicId: string,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.WAIT_FOR_INTERNAL_ACTION(
          supportCasePublicId,
        ),
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Resolve a Support Case through its lifecycle action.
   *
   * POST /support-cases/:supportCasePublicId/resolve
   */
  public async resolve(
    supportCasePublicId: string,
    request: ResolveAdminSupportCaseRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.RESOLVE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Close a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/close
   */
  public async close(
    supportCasePublicId: string,
    request: CloseAdminSupportCaseRequest = {},
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.CLOSE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  /**
   * Cancel a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/cancel
   */
  public async cancel(
    supportCasePublicId: string,
    request: CancelAdminSupportCaseRequest = {},
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_CASE_ACTION_ENDPOINTS.CANCEL(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }
}

// =============================================================================
// Shared API Instance
// =============================================================================

/**
 * Shared Support Cases API adapter.
 *
 * Other Support API services and React Query hooks should import this
 * instance instead of constructing their own adapter.
 */
export const adminSupportCasesApi = new AdminSupportCasesApi();
