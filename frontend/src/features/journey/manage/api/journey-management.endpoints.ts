
// -----------------------------------------------------------------------------
// Path: src/features/provider/journey-management/api/journey-management.endpoints.ts
// -----------------------------------------------------------------------------
//
// sisiMove — Provider Journey Management API Endpoints
//
// Responsibilities:
// - centralize Journey Management REST endpoint paths;
// - preserve backend controller route definitions;
// - encode public identifiers used in URL segments;
// - keep Journey, Booking, Boarding and Messaging identities separate.
//
// This file does not:
// - execute HTTP requests;
// - define request or response DTOs;
// - implement authentication;
// - introduce frontend-only backend routes.
//
// -----------------------------------------------------------------------------

// =============================================================================
// URL Segment Utility
// =============================================================================

function segment(value: string): string {
  return encodeURIComponent(value);
}

// =============================================================================
// Journey Endpoints
// =============================================================================

const journeyRoot = '/journeys';

const journeyEndpoints = {
  /**
   * GET /journeys/me
   *
   * Returns journeys belonging to the authenticated provider.
   */
  myJourneys: (): string => `${journeyRoot}/me`,

  /**
   * GET /journeys/me/:journeyPublicId
   *
   * Returns detailed information for one journey owned by the
   * authenticated provider.
   */
  myJourneyDetail: (journeyPublicId: string): string =>
    `${journeyRoot}/me/${segment(journeyPublicId)}`,

  /**
   * POST /journeys
   *
   * Creates a journey for the authenticated provider.
   */
  create: (): string => journeyRoot,

  /**
   * POST /journeys/:journeyPublicId/publish
   */
  publish: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/publish`,

  /**
   * POST /journeys/:journeyPublicId/start
   */
  start: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/start`,

  /**
   * POST /journeys/:journeyPublicId/complete
   */
  complete: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/complete`,

  /**
   * POST /journeys/:journeyPublicId/cancel
   */
  cancel: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/cancel`,

  /**
   * POST /journeys/:journeyPublicId/expire
   */
  expire: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/expire`,

  /**
   * GET /journeys/:journeyPublicId/corridor
   * POST /journeys/:journeyPublicId/corridor
   * DELETE /journeys/:journeyPublicId/corridor
   */
  corridor: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/corridor`,

  /**
   * GET /journeys/:journeyPublicId/waypoints
   * POST /journeys/:journeyPublicId/waypoints
   */
  waypoints: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/waypoints`,

  /**
   * DELETE /journeys/:journeyPublicId/waypoints/:waypointPublicId
   */
  waypoint: (
    journeyPublicId: string,
    waypointPublicId: string,
  ): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/waypoints/${segment(waypointPublicId)}`,

  /**
   * GET /journeys/:journeyPublicId/schedule
   * POST /journeys/:journeyPublicId/schedule
   * DELETE /journeys/:journeyPublicId/schedule
   */
  schedule: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/schedule`,

  /**
   * GET /journeys/:journeyPublicId/vehicle
   * POST /journeys/:journeyPublicId/vehicle
   * DELETE /journeys/:journeyPublicId/vehicle
   */
  vehicle: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/vehicle`,

  /**
   * GET /journeys/:journeyPublicId/capacity
   * POST /journeys/:journeyPublicId/capacity
   * DELETE /journeys/:journeyPublicId/capacity
   */
  capacity: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/capacity`,

  /**
   * GET /journeys/:journeyPublicId/pricing
   * POST /journeys/:journeyPublicId/pricing
   * DELETE /journeys/:journeyPublicId/pricing
   */
  pricing: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/pricing`,

  /**
   * GET /journeys/:journeyPublicId/preferences
   * POST /journeys/:journeyPublicId/preferences
   * DELETE /journeys/:journeyPublicId/preferences
   */
  preferences: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/preferences`,

  /**
   * GET /journeys/:journeyPublicId/assets
   * POST /journeys/:journeyPublicId/assets
   */
  assets: (journeyPublicId: string): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/assets`,

  /**
   * GET /journeys/:journeyPublicId/assets/:assetPublicId
   * DELETE /journeys/:journeyPublicId/assets/:assetPublicId
   */
  asset: (
    journeyPublicId: string,
    assetPublicId: string,
  ): string =>
    `${journeyRoot}/${segment(journeyPublicId)}/assets/${segment(assetPublicId)}`,
} as const;

// =============================================================================
// Booking Endpoints
// =============================================================================

const bookingRoot = '/journey-bookings';

const bookingEndpoints = {
  /**
   * GET /journey-bookings/journey/:journeyPublicId
   */
  byJourney: (journeyPublicId: string): string =>
    `${bookingRoot}/journey/${segment(journeyPublicId)}`,

  /**
   * GET /journey-bookings/:journeyBookingPublicId
   */
  detail: (journeyBookingPublicId: string): string =>
    `${bookingRoot}/${segment(journeyBookingPublicId)}`,

  /**
   * GET /journey-bookings/:journeyBookingPublicId/detail
   */
  detailed: (journeyBookingPublicId: string): string =>
    `${bookingRoot}/${segment(journeyBookingPublicId)}/detail`,

  /**
   * GET /journey-bookings/count
   */
  count: (): string => `${bookingRoot}/count`,
} as const;

// =============================================================================
// Boarding Endpoints
// =============================================================================

const boardingRoot = '/journey-boardings';

const boardingEndpoints = {
  /**
   * GET /journey-boardings/journey/:journeyId
   *
   * journeyId is the Journey public identifier.
   * It is not the Boarding aggregate public identifier.
   */
  byJourney: (journeyPublicId: string): string =>
    `${boardingRoot}/journey/${segment(journeyPublicId)}`,

  /**
   * GET /journey-boardings/:journeyBoardingPublicId
   */
  detail: (journeyBoardingPublicId: string): string =>
    `${boardingRoot}/${segment(journeyBoardingPublicId)}`,

  /**
   * GET /journey-boardings/:journeyBoardingPublicId/participants
   */
  participants: (journeyBoardingPublicId: string): string =>
    `${boardingRoot}/${segment(journeyBoardingPublicId)}/participants`,

  /**
   * GET /journey-boardings/:journeyBoardingPublicId/participants/:participantIdentityPublicId/summary
   */
  participantSummary: (
    journeyBoardingPublicId: string,
    participantIdentityPublicId: string,
  ): string =>
    `${boardingRoot}/${segment(journeyBoardingPublicId)}/participants/${segment(participantIdentityPublicId)}/summary`,

  /**
   * GET /journey-boardings/participants/count
   */
  participantCount: (): string =>
    `${boardingRoot}/participants/count`,
} as const;

// =============================================================================
// Messaging Conversation Endpoints
// =============================================================================

const messagingConversationRoot = '/messaging/conversations';

const messagingConversationEndpoints = {
  /**
   * GET /messaging/conversations
   */
  list: (): string => messagingConversationRoot,

  /**
   * GET /messaging/conversations/journey/:journeyPublicId
   */
  byJourney: (journeyPublicId: string): string =>
    `${messagingConversationRoot}/journey/${segment(journeyPublicId)}`,

  /**
   * GET /messaging/conversations/booking/:bookingPublicId
   */
  byBooking: (bookingPublicId: string): string =>
    `${messagingConversationRoot}/booking/${segment(bookingPublicId)}`,

  /**
   * GET /messaging/conversations/:conversationPublicId
   */
  detail: (conversationPublicId: string): string =>
    `${messagingConversationRoot}/${segment(conversationPublicId)}`,
} as const;

// =============================================================================
// Messaging Message Endpoints
// =============================================================================

const messagingMessageRoot = '/messaging/messages';

const messagingMessageEndpoints = {
  /**
   * GET /messaging/messages
   *
   * Filtering is supplied through RequestOptions query parameters.
   */
  list: (): string => messagingMessageRoot,

  /**
   * GET /messaging/messages/:messagePublicId
   */
  detail: (messagePublicId: string): string =>
    `${messagingMessageRoot}/${segment(messagePublicId)}`,

  /**
   * POST /messaging/conversations/:conversationPublicId/messages
   */
  conversationMessages: (conversationPublicId: string): string =>
    `${messagingConversationRoot}/${segment(conversationPublicId)}/messages`,
} as const;

// =============================================================================
// Public Endpoint Registry
// =============================================================================

export const JOURNEY_MANAGEMENT_ENDPOINTS = {
  journeys: journeyEndpoints,
  bookings: bookingEndpoints,
  boarding: boardingEndpoints,
  conversations: messagingConversationEndpoints,
  messages: messagingMessageEndpoints,
} as const;
