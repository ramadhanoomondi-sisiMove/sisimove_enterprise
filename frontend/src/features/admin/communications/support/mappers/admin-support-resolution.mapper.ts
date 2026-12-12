
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Resolution Mapper
// -----------------------------------------------------------------------------

import type {
  AdminSupportResolution,
} from '../models/admin-support-resolution.model';

import type {
  AdminSupportResolutionResponse,
} from '../types/admin-support-response.types';

import {
  AdminSupportDateMapper,
} from './admin-support-date.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportResolutionMapper {
  public static toModel(
    response: AdminSupportResolutionResponse,
  ): AdminSupportResolution {
    return {
      publicId: response.publicId,

      type: response.type,
      summary: response.summary,
      resolvedByPublicId: response.resolvedByPublicId,

      resolvedAt: AdminSupportDateMapper.toDate(
        response.resolvedAt,
        'resolution.resolvedAt',
      ),

      createdAt: AdminSupportDateMapper.toDate(
        response.createdAt,
        'resolution.createdAt',
      ),

      updatedAt: AdminSupportDateMapper.toDate(
        response.updatedAt,
        'resolution.updatedAt',
      ),
    };
  }
}

export default AdminSupportResolutionMapper;
