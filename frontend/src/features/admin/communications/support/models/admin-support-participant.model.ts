// -----------------------------------------------------------------------------
// sisiMove — Admin Support Participant Model
// -----------------------------------------------------------------------------

import type {
  AdminSupportParticipantRole,
} from './enums';

// =============================================================================
// Model
// =============================================================================

export interface AdminSupportParticipant {
  // Identity

  readonly publicId: string;
  readonly memberPublicId: string;

  // Participation

  readonly role: AdminSupportParticipantRole;
  readonly joinedAt: Date;
  readonly leftAt: Date | undefined;
  readonly isActive: boolean;
  readonly hasLeft: boolean;

  // Audit

  readonly createdAt: Date;
  readonly updatedAt: Date;
}