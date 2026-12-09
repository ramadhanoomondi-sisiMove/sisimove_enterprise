
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging API Endpoints
 * -----------------------------------------------------------------------------
 *
 * Central endpoint definitions for the Admin Messaging feature.
 *
 * Paths are relative to the configured API base URL.
 *
 * -----------------------------------------------------------------------------
 */

const MESSAGING_BASE = '/messaging';

const CONVERSATIONS_BASE = `${MESSAGING_BASE}/conversations`;

const MESSAGES_BASE = `${MESSAGING_BASE}/messages`;

/**
 * Encode public identifiers used in endpoint paths.
 */
const encodePublicId = (publicId: string): string =>
  encodeURIComponent(publicId);

// =============================================================================
// Conversation Endpoints
// =============================================================================

export const ADMIN_MESSAGING_CONVERSATION_ENDPOINTS = {
  CREATE: CONVERSATIONS_BASE,

  LIST: CONVERSATIONS_BASE,

  GET_BY_ID: (publicId: string) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(publicId)}`,

  GET_BY_JOURNEY: (journeyPublicId: string) =>
    `${CONVERSATIONS_BASE}/journey/${encodePublicId(journeyPublicId)}`,

  GET_BY_BOOKING: (bookingPublicId: string) =>
    `${CONVERSATIONS_BASE}/booking/${encodePublicId(bookingPublicId)}`,

  CLOSE: (publicId: string) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(publicId)}/close`,
} as const;

// =============================================================================
// Participant Endpoints
// =============================================================================

export const ADMIN_MESSAGING_PARTICIPANT_ENDPOINTS = {
  ADD: (conversationPublicId: string) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/participants`,

  LEAVE: (
    conversationPublicId: string,
    participantPublicId: string,
  ) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/participants/${encodePublicId(participantPublicId)}/leave`,

  REMOVE: (
    conversationPublicId: string,
    participantPublicId: string,
  ) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/participants/${encodePublicId(participantPublicId)}/remove`,

  MARK_READ: (
    conversationPublicId: string,
    participantPublicId: string,
  ) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/participants/${encodePublicId(participantPublicId)}/read`,
} as const;

// =============================================================================
// Message Endpoints
// =============================================================================

export const ADMIN_MESSAGING_MESSAGE_ENDPOINTS = {
  LIST: MESSAGES_BASE,

  GET_BY_ID: (publicId: string) =>
    `${MESSAGES_BASE}/${encodePublicId(publicId)}`,

  SEND: (conversationPublicId: string) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/messages`,

  EDIT: (
    conversationPublicId: string,
    publicId: string,
  ) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/messages/${encodePublicId(publicId)}`,

  DELETE: (
    conversationPublicId: string,
    publicId: string,
  ) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/messages/${encodePublicId(publicId)}/delete`,

  MODERATE: (
    conversationPublicId: string,
    publicId: string,
  ) =>
    `${CONVERSATIONS_BASE}/${encodePublicId(conversationPublicId)}/messages/${encodePublicId(publicId)}/moderate`,
} as const;
