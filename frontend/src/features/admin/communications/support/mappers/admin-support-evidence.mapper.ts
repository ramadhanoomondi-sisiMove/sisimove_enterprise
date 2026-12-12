
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Evidence Mapper
// -----------------------------------------------------------------------------

import type {
  AdminSupportEvidence,
} from '../models/admin-support-evidence.model';

import type {
  AdminSupportEvidenceResponse,
} from '../types/admin-support-response.types';

import {
  AdminSupportDateMapper,
} from './admin-support-date.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportEvidenceMapper {
  public static toModel(
    response: AdminSupportEvidenceResponse,
  ): AdminSupportEvidence {
    return {
      publicId: response.publicId,
      submittedByPublicId: response.submittedByPublicId,

      assetId: response.assetId,
      description: response.description ?? undefined,

      createdAt: AdminSupportDateMapper.toDate(
        response.createdAt,
        'evidence.createdAt',
      ),
    };
  }

  public static toModels(
    responses: readonly AdminSupportEvidenceResponse[],
  ): AdminSupportEvidence[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminSupportEvidenceMapper;
