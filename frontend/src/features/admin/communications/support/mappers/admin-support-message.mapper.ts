
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Message Mapper
// -----------------------------------------------------------------------------

import type {
  AdminSupportMessage,
} from '../models/admin-support-message.model';

import type {
  AdminSupportMessageResponse,
} from '../types/admin-support-response.types';

import {
  AdminSupportDateMapper,
} from './admin-support-date.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportMessageMapper {
  public static toModel(
    response: AdminSupportMessageResponse,
  ): AdminSupportMessage {
    return {
      publicId: response.publicId,
      senderPublicId: response.senderPublicId,

      type: response.type,

      content: response.content ?? undefined,
      assetId: response.assetId ?? undefined,

      sentAt: AdminSupportDateMapper.toDate(
        response.sentAt,
        'message.sentAt',
      ),

      editedAt: AdminSupportDateMapper.toOptionalDate(
        response.editedAt,
        'message.editedAt',
      ),

      deletedAt: AdminSupportDateMapper.toOptionalDate(
        response.deletedAt,
        'message.deletedAt',
      ),

      isEdited: response.isEdited,
      isDeleted: response.isDeleted,

      createdAt: AdminSupportDateMapper.toDate(
        response.createdAt,
        'message.createdAt',
      ),

      updatedAt: AdminSupportDateMapper.toDate(
        response.updatedAt,
        'message.updatedAt',
      ),
    };
  }

  public static toModels(
    responses: readonly AdminSupportMessageResponse[],
  ): AdminSupportMessage[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminSupportMessageMapper;
