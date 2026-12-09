
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Conversation Model
 * -----------------------------------------------------------------------------
 *
 * Frontend representation of the backend Messaging Conversation response.
 *
 * Field names and meanings must remain aligned with the backend response
 * mapper.
 *
 * -----------------------------------------------------------------------------
 */

import {
  AdminMessagingConversationStatus,
  AdminMessagingConversationType,
} from './admin-messaging-conversation.enums';

import type {
  AdminMessagingParticipant,
} from './admin-messaging-participant.model';

/**
 * Admin Messaging Conversation response.
 */
export interface AdminMessagingConversation {
  publicId: string;

  journeyPublicId: string;
  bookingPublicId?: string;

  type: AdminMessagingConversationType;
  status: AdminMessagingConversationStatus;

  isJourneyConversation: boolean;
  isDirectConversation: boolean;

  isActive: boolean;
  isClosed: boolean;
  isUsable: boolean;

  canBeModified: boolean;
  canReceiveMessages: boolean;
  canBeClosed: boolean;

  hasBooking: boolean;

  participantCount: number;
  hasParticipants: boolean;
  participants: AdminMessagingParticipant[];

  messageCount: number;
  hasMessages: boolean;

  lastMessageAt?: Date;
  closedAt?: Date;

  createdAt: Date;
  updatedAt: Date;
}
