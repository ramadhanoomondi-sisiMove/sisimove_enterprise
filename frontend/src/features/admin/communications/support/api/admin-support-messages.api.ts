
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Messages API
 * -----------------------------------------------------------------------------
 *
 * HTTP adapter for Support Case message operations.
 *
 * Responsibilities:
 *
 * - Retrieve messages belonging to a Support Case.
 * - Add a message to a Support Case.
 * - Edit an existing Support Case message.
 * - Delete a Support Case message.
 * - Convert backend message responses into frontend models.
 * - Convert updated Support Case responses into frontend models.
 *
 * Architectural boundaries:
 *
 * - All HTTP requests use authenticatedApiClient.
 * - Endpoint paths come from admin-support.endpoints.ts.
 * - Message response conversion belongs to AdminSupportMessageMapper.
 * - Updated case response conversion belongs to AdminSupportCaseMapper.
 * - The authenticated identity determines the message sender on the backend.
 *
 * Backend controller:
 *
 *   GET  /support-cases/:supportCasePublicId/messages
 *   POST /support-cases/:supportCasePublicId/messages
 *   POST /support-cases/:supportCasePublicId/messages/:messagePublicId/edit
 *   POST /support-cases/:supportCasePublicId/messages/:messagePublicId/delete
 *
 * -----------------------------------------------------------------------------
 */

import { authenticatedApiClient } from '@/features/authentication/http/authenticated-api-client';

import {
  ADMIN_SUPPORT_MESSAGE_ENDPOINTS,
} from './admin-support.endpoints';

import {
  AdminSupportCaseMapper,
} from '../mappers/admin-support-case.mapper';

import {
  AdminSupportMessageMapper,
} from '../mappers/admin-support-message.mapper';

import type {
  AdminSupportCase,
} from '../models/admin-support-case.model';

import type {
  AdminSupportMessage,
} from '../models/admin-support-message.model';

import type {
  AdminSupportCaseResponse,
  AdminSupportMessageResponse,
} from '../types/admin-support-response.types';

// =============================================================================
// Request Contracts
// =============================================================================

/**
 * Request body for adding a message to a Support Case.
 *
 * The backend derives senderPublicId from the authenticated identity.
 *
 * The message type is kept as a string because the exact backend enum
 * members have not yet been verified.
 */
export interface AddAdminSupportMessageRequest {
  readonly type: string;
  readonly content?: string;
  readonly assetId?: string;
  readonly sentAt?: string;
}

/**
 * Request body for editing an existing Support Case message.
 */
export interface EditAdminSupportMessageRequest {
  readonly content: string;
}

/**
 * Request body for deleting a Support Case message.
 *
 * The backend accepts an optional deletedAt timestamp.
 */
export interface DeleteAdminSupportMessageRequest {
  readonly deletedAt?: string;
}

// =============================================================================
// API Adapter
// =============================================================================

/**
 * Support Case messages HTTP adapter.
 *
 * Handles message-specific API operations and maps backend responses
 * into the corresponding frontend models.
 */
export class AdminSupportMessagesApi {
  // ===========================================================================
  // Message Queries
  // ===========================================================================

  /**
   * Retrieve messages belonging to a Support Case.
   *
   * GET /support-cases/:supportCasePublicId/messages
   */
  public async getAll(
    supportCasePublicId: string,
  ): Promise<AdminSupportMessage[]> {
    const response =
      await authenticatedApiClient.get<AdminSupportMessageResponse[]>(
        ADMIN_SUPPORT_MESSAGE_ENDPOINTS.ALL(supportCasePublicId),
      );

    return AdminSupportMessageMapper.toModels(response);
  }

  // ===========================================================================
  // Message Creation
  // ===========================================================================

  /**
   * Add a message to a Support Case.
   *
   * POST /support-cases/:supportCasePublicId/messages
   *
   * The backend derives senderPublicId from the authenticated identity.
   * The response is the updated Support Case aggregate.
   */
  public async add(
    supportCasePublicId: string,
    request: AddAdminSupportMessageRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_MESSAGE_ENDPOINTS.CREATE(supportCasePublicId),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  // ===========================================================================
  // Message Editing
  // ===========================================================================

  /**
   * Edit an existing Support Case message.
   *
   * POST /support-cases/:supportCasePublicId/messages/:messagePublicId/edit
   *
   * The backend expects the updated message content.
   * The response is the updated Support Case aggregate.
   */
  public async edit(
    supportCasePublicId: string,
    messagePublicId: string,
    request: EditAdminSupportMessageRequest,
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_MESSAGE_ENDPOINTS.EDIT(
          supportCasePublicId,
          messagePublicId,
        ),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }

  // ===========================================================================
  // Message Deletion
  // ===========================================================================

  /**
   * Delete a Support Case message.
   *
   * POST /support-cases/:supportCasePublicId/messages/:messagePublicId/delete
   *
   * This is a POST action, not an HTTP DELETE request.
   * The backend accepts an optional deletedAt timestamp.
   * The response is the updated Support Case aggregate.
   */
  public async delete(
    supportCasePublicId: string,
    messagePublicId: string,
    request: DeleteAdminSupportMessageRequest = {},
  ): Promise<AdminSupportCase> {
    const response =
      await authenticatedApiClient.post<AdminSupportCaseResponse>(
        ADMIN_SUPPORT_MESSAGE_ENDPOINTS.DELETE(
          supportCasePublicId,
          messagePublicId,
        ),
        request,
      );

    return AdminSupportCaseMapper.toModel(response);
  }
}

// =============================================================================
// Shared API Instance
// =============================================================================

/**
 * Shared Support Case messages API adapter.
 */
export const adminSupportMessagesApi =
  new AdminSupportMessagesApi();
