
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Participant Mapper
// -----------------------------------------------------------------------------

import type {
  AdminSupportParticipant,
} from '../models/admin-support-participant.model';

import {
  AdminSupportParticipantRole,
} from '../models/enums';

import type {
  AdminSupportParticipantResponse,
} from '../types/admin-support-response.types';

import {
  AdminSupportDateMapper,
} from './admin-support-date.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportParticipantMapper {
  public static toModel(
    response: AdminSupportParticipantResponse,
  ): AdminSupportParticipant {
    return {
      publicId: response.publicId,
      memberPublicId: response.memberPublicId,

      role: response.role as AdminSupportParticipantRole,

      joinedAt: AdminSupportDateMapper.toDate(
        response.joinedAt,
        'participant.joinedAt',
      ),

      leftAt: AdminSupportDateMapper.toOptionalDate(
        response.leftAt,
        'participant.leftAt',
      ),

      isActive: response.isActive,
      hasLeft: response.hasLeft,

      createdAt: AdminSupportDateMapper.toDate(
        response.createdAt,
        'participant.createdAt',
      ),

      updatedAt: AdminSupportDateMapper.toDate(
        response.updatedAt,
        'participant.updatedAt',
      ),
    };
  }

  public static toModels(
    responses: readonly AdminSupportParticipantResponse[],
  ): AdminSupportParticipant[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminSupportParticipantMapper;
