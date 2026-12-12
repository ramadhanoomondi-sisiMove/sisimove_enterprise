
// -----------------------------------------------------------------------------
// sisiMove — Admin Support Case Mapper
// -----------------------------------------------------------------------------
//
// Maps Support Case API responses into frontend domain models.
//
// Responsibilities:
//
// - Map the Support Case response.
// - Map aggregate-owned child resources.
// - Preserve backend lifecycle and aggregate metadata.
// - Convert API date values into Date instances.
// - Exclude all internal persistence identifiers.
//
// -----------------------------------------------------------------------------

import type {
  AdminSupportCase,
} from '../models/admin-support-case.model';

import {
  AdminSupportCaseStatus,
  AdminSupportCasePriority,
  AdminSupportCaseCategory,
} from '../models/enums';

import type {
  AdminSupportCaseResponse,
} from '../types/admin-support-response.types';

import {
  AdminSupportDateMapper,
} from './admin-support-date.mapper';

import {
  AdminSupportParticipantMapper,
} from './admin-support-participant.mapper';

import {
  AdminSupportMessageMapper,
} from './admin-support-message.mapper';

import {
  AdminSupportNoteMapper,
} from './admin-support-note.mapper';

import {
  AdminSupportEvidenceMapper,
} from './admin-support-evidence.mapper';

import {
  AdminSupportResolutionMapper,
} from './admin-support-resolution.mapper';

// =============================================================================
// Mapper
// =============================================================================

export class AdminSupportCaseMapper {
  // ===========================================================================
  // Single Response
  // ===========================================================================

  /**
   * Maps one complete Support Case API response.
   */
  public static toModel(
    response: AdminSupportCaseResponse,
  ): AdminSupportCase {
    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      publicId: response.publicId,
      requesterPublicId: response.requesterPublicId,

      // -----------------------------------------------------------------------
      // Case
      // -----------------------------------------------------------------------

      status: response.status as AdminSupportCaseStatus,
      priority: response.priority as AdminSupportCasePriority,
      category: response.category as AdminSupportCaseCategory,

      subject: response.subject,
      description: response.description ?? undefined,

      // -----------------------------------------------------------------------
      // Reference
      // -----------------------------------------------------------------------

      referenceType: response.referenceType ?? undefined,
      referencePublicId: response.referencePublicId ?? undefined,

      // -----------------------------------------------------------------------
      // Assignment
      // -----------------------------------------------------------------------

      assignedToPublicId:
        response.assignedToPublicId ?? undefined,

      isAssigned: response.isAssigned,

      // -----------------------------------------------------------------------
      // Case Lifecycle
      // -----------------------------------------------------------------------

      openedAt: AdminSupportDateMapper.toDate(
        response.openedAt,
        'case.openedAt',
      ),

      resolvedAt: AdminSupportDateMapper.toOptionalDate(
        response.resolvedAt,
        'case.resolvedAt',
      ),

      closedAt: AdminSupportDateMapper.toOptionalDate(
        response.closedAt,
        'case.closedAt',
      ),

      cancelledAt: AdminSupportDateMapper.toOptionalDate(
        response.cancelledAt,
        'case.cancelledAt',
      ),

      isResolved: response.isResolved,
      isClosed: response.isClosed,
      isCancelled: response.isCancelled,
      isOpen: response.isOpen,

      version: response.version,

      // -----------------------------------------------------------------------
      // Participants
      // -----------------------------------------------------------------------

      participantCount: response.participantCount,
      hasParticipants: response.hasParticipants,

      participants: AdminSupportParticipantMapper.toModels(
        response.participants,
      ),

      // -----------------------------------------------------------------------
      // Messages
      // -----------------------------------------------------------------------

      messageCount: response.messageCount,
      hasMessages: response.hasMessages,

      messages: AdminSupportMessageMapper.toModels(
        response.messages,
      ),

      // -----------------------------------------------------------------------
      // Notes
      // -----------------------------------------------------------------------

      noteCount: response.noteCount,
      hasNotes: response.hasNotes,

      notes: AdminSupportNoteMapper.toModels(
        response.notes,
      ),

      // -----------------------------------------------------------------------
      // Evidence
      // -----------------------------------------------------------------------

      evidenceCount: response.evidenceCount,
      hasEvidence: response.hasEvidence,

      evidence: AdminSupportEvidenceMapper.toModels(
        response.evidence,
      ),

      // -----------------------------------------------------------------------
      // Resolution
      // -----------------------------------------------------------------------

      hasResolution: response.hasResolution,

      resolution:
        response.resolution != null
          ? AdminSupportResolutionMapper.toModel(
              response.resolution,
            )
          : undefined,
    };
  }

  // ===========================================================================
  // Collection Response
  // ===========================================================================

  /**
   * Maps a collection of Support Case API responses.
   */
  public static toModels(
    responses: readonly AdminSupportCaseResponse[],
  ): AdminSupportCase[] {
    return responses.map((response) => this.toModel(response));
  }
}

export default AdminSupportCaseMapper;
