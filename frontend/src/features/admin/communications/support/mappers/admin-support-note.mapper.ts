
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Note Mapper
// -----------------------------------------------------------------------------

import type {
  AdminSupportNote,
} from '../models/admin-support-note.model';

import type {
  AdminSupportNoteResponse,
} from '../types/admin-support-response.types';

import {
  AdminSupportDateMapper,
} from './admin-support-date.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportNoteMapper {
  public static toModel(
    response: AdminSupportNoteResponse,
  ): AdminSupportNote {
    return {
      publicId: response.publicId,
      authorPublicId: response.authorPublicId,

      content: response.content,

      createdAt: AdminSupportDateMapper.toDate(
        response.createdAt,
        'note.createdAt',
      ),

      updatedAt: AdminSupportDateMapper.toDate(
        response.updatedAt,
        'note.updatedAt',
      ),
    };
  }

  public static toModels(
    responses: readonly AdminSupportNoteResponse[],
  ): AdminSupportNote[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminSupportNoteMapper;
