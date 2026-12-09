
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Participant Model
 * -----------------------------------------------------------------------------
 *
 * Frontend representation of the backend Messaging Conversation Participant
 * response.
 *
 * Field names and meanings must remain aligned with the backend response
 * mapper.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingParticipantRole,
  AdminMessagingParticipantStatus,
} from './admin-messaging-participant.enums';

/**
 * Admin Messaging Conversation Participant response.
 */
export interface AdminMessagingParticipant {
  publicId: string;
  memberPublicId: string;

  role: AdminMessagingParticipantRole;

  isProvider: boolean;
  isPassenger: boolean;

  status: AdminMessagingParticipantStatus;

  isActive: boolean;
  hasLeft: boolean;
  isRemoved: boolean;
  isUsable: boolean;

  canBeModified: boolean;
  canLeave: boolean;
  canBeRemoved: boolean;
  canReadMessages: boolean;
  canSendMessages: boolean;

  joinedAt: Date;
  leftAt?: Date;
  removedAt?: Date;

  hasReadPosition: boolean;
  lastReadAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}
