
 // -----------------------------------------------------------------------------
 // Path: src/foundation/routing/authenticated-routes.ts
 // -----------------------------------------------------------------------------
 //
 // sisiMove — Authenticated Routes
 //
 // Canonical URL construction for authenticated application surfaces.
 //
 // This file defines URL construction only.
 //
 // It does NOT:
 // - authenticate users;
 // - inspect authentication state;
 // - restore sessions;
 // - redirect unauthenticated users;
 // - enforce verification;
 // - enforce permissions;
 // - determine lifecycle capabilities;
 // - perform navigation;
 // - define Next.js middleware.
 //
 // Those responsibilities belong to their respective application boundaries.
 //
 // -----------------------------------------------------------------------------

// =============================================================================
// Shared Journey Route Builders
// =============================================================================

/**
 * Constructs the canonical URL for an individual Journey management surface.
 *
 * Next.js route:
 * app/(authenticated)/my-journeys/[publicId]/page.tsx
 */
const journeyManagementRoute = (journeyPublicId: string): string =>
  `/my-journeys/${encodeURIComponent(journeyPublicId)}`;

/**
 * Constructs the canonical URL for a Booking belonging to a Journey.
 *
 * Booking identity remains distinct from Journey identity.
 *
 * Next.js route:
 * app/(authenticated)/my-journeys/[publicId]/bookings/[bookingPublicId]/page.tsx
 */
const journeyBookingRoute = (
  journeyPublicId: string,
  bookingPublicId: string,
): string =>
  `${journeyManagementRoute(journeyPublicId)}/bookings/${encodeURIComponent(
    bookingPublicId,
  )}`;

// =============================================================================
// Authenticated Routes
// =============================================================================

export const AUTHENTICATED_ROUTES = {
  // ===========================================================================
  // Application Home
  // ===========================================================================

  /**
   * Authenticated application home / Journey marketplace entry point.
   */
  HOME: "/home",

  // ===========================================================================
  // My Journeys
  // ===========================================================================

  /**
   * Authenticated Journey provider's Journey collection.
   *
   * Source:
   * useMyJourneys()
   *     ↓
   * GET /journeys/me
   */
  MY_JOURNEYS: "/my-journeys",

  /**
   * Journey creation entry point.
   */
  MY_JOURNEY_NEW: "/my-journeys/new",

  /**
   * Canonical individual Journey management landing page.
   *
   * Next.js route:
   * app/(authenticated)/my-journeys/[publicId]/page.tsx
   */
  MY_JOURNEY_MANAGEMENT: journeyManagementRoute,

  /**
   * Backward-compatible alias for the canonical individual Journey route.
   */
  MY_JOURNEY: journeyManagementRoute,

  // ===========================================================================
  // Journey Creation / Editing Workflow
  // ===========================================================================

  /**
   * Journey creation/edit workflow root.
   */
  JOURNEY_CREATE: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit`,

  /**
   * Journey route creation/edit step.
   */
  JOURNEY_CREATE_ROUTE: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/route`,

  /**
   * Journey schedule creation/edit step.
   */
  JOURNEY_CREATE_SCHEDULE: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/schedule`,

  /**
   * Journey vehicle creation/edit step.
   */
  JOURNEY_CREATE_VEHICLE: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/vehicle`,

  /**
   * Journey capacity / seats creation/edit step.
   */
  JOURNEY_CREATE_SEATS: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/seats`,

  /**
   * Journey pricing creation/edit step.
   */
  JOURNEY_CREATE_PRICING: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/pricing`,

  /**
   * Journey preferences creation/edit step.
   */
  JOURNEY_CREATE_PREFERENCES: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/preferences`,

  /**
   * Journey asset/photo creation/edit step.
   */
  JOURNEY_CREATE_PHOTOS: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/photos`,

  /**
   * Journey final review step before publication.
   */
  JOURNEY_CREATE_REVIEW: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/edit/review`,

  // ===========================================================================
  // Journey Operational Surfaces
  // ===========================================================================

  /**
   * Journey-specific bookings collection for the provider.
   *
   * Next.js route:
   * [publicId]/bookings/page.tsx
   */
  JOURNEY_BOOKINGS: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/bookings`,

  /**
   * Individual Booking detail within a Journey's booking collection.
   *
   * Both Journey and Booking public IDs are required.
   *
   * Next.js route:
   * [publicId]/bookings/[bookingPublicId]/page.tsx
   */
  JOURNEY_BOOKING: journeyBookingRoute,

  /**
   * Backward-compatible descriptive alias for an individual Journey Booking.
   */
  JOURNEY_BOOKING_DETAIL: journeyBookingRoute,

  /**
   * Journey boarding operational surface.
   *
   * Next.js route:
   * [publicId]/boarding/page.tsx
   */
  JOURNEY_BOARDING: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/boarding`,

  /**
   * Journey activity timeline and operational history.
   *
   * Next.js route:
   * [publicId]/activity/page.tsx
   */
  JOURNEY_ACTIVITY: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/activity`,

  /**
   * Journey-specific messaging surface.
   *
   * Next.js route:
   * [publicId]/messages/page.tsx
   */
  JOURNEY_MESSAGES: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/messages`,

  /**
   * Journey completion operational surface.
   *
   * Retained as a route builder for the existing completion workflow.
   * A corresponding page route is not included in the supplied structure.
   */
  JOURNEY_COMPLETION: (journeyPublicId: string) =>
    `${journeyManagementRoute(journeyPublicId)}/completion`,

  // ===========================================================================
  // Bookings
  // ===========================================================================

  /**
   * Authenticated traveller's booking collection.
   */
  MY_BOOKINGS: "/my-bookings",

  /**
   * Booking creation/review entry point.
   *
   * This does NOT represent an existing Booking aggregate.
   */
  BOOKING_NEW: (journeyPublicId: string) =>
    `/bookings/new?journeyPublicId=${encodeURIComponent(journeyPublicId)}`,

  /**
   * Authenticated booking detail.
   */
  BOOKING: (bookingPublicId: string) =>
    `/bookings/${encodeURIComponent(bookingPublicId)}`,

  /**
   * Participants associated with a specific booking.
   */
  BOOKING_PARTICIPANTS: (bookingPublicId: string) =>
    `/my-bookings/${encodeURIComponent(bookingPublicId)}/participants`,

  // ===========================================================================
  // Verification
  // ===========================================================================

  /**
   * Dedicated authenticated verification onboarding flow.
   */
  VERIFICATION: "/verification",

  // ===========================================================================
  // Assets
  // ===========================================================================

  /**
   * Authenticated member asset collection.
   */
  ASSETS: "/assets",

  // ===========================================================================
  // Messaging
  // ===========================================================================

  /**
   * Authenticated messaging inbox.
   */
  MESSAGES: "/messages",

  /**
   * Authenticated messaging conversation.
   */
  MESSAGING_CONVERSATION: (conversationPublicId: string) =>
    `/messages/${encodeURIComponent(conversationPublicId)}`,

  // ===========================================================================
  // Notifications
  // ===========================================================================

  /**
   * Authenticated notification collection.
   */
  NOTIFICATIONS: "/notifications",

  /**
   * Authenticated notification detail.
   */
  NOTIFICATION: (notificationPublicId: string) =>
    `/notifications/${encodeURIComponent(notificationPublicId)}`,

  /**
   * Authenticated notification preferences.
   */
  NOTIFICATION_SETTINGS: "/settings/notifications",

  // ===========================================================================
  // Traveller Profile
  // ===========================================================================

  /**
   * Authenticated member profile.
   */
  PROFILE: "/profile",

  /**
   * Authenticated member verification management surface.
   */
  PROFILE_VERIFICATION: "/profile/verification",

  /**
   * Authenticated member account settings.
   */
  SETTINGS: "/profile/settings",

  // ===========================================================================
  // Financial / Wallet
  // ===========================================================================

  /**
   * Authenticated member wallet.
   */
  WALLET: "/wallet",

  /**
   * Wallet top-up workflow.
   */
  WALLET_TOP_UP: "/wallet/top-up",

  /**
   * Wallet withdrawal workflow.
   */
  WALLET_WITHDRAW: "/wallet/withdraw",

  /**
   * Wallet transaction collection.
   */
  WALLET_TRANSACTIONS: "/wallet/transactions",

  /**
   * Wallet transaction detail.
   */
  WALLET_TRANSACTION: (transactionPublicId: string) =>
    `/wallet/transactions/${encodeURIComponent(transactionPublicId)}`,

  /**
   * Authenticated wallet payment methods.
   */
  WALLET_PAYMENT_METHODS: "/wallet/payment-methods",

  // ===========================================================================
  // Support
  // ===========================================================================

  /**
   * Authenticated member support collection.
   */
  SUPPORT: "/support",

  /**
   * Create a new support case.
   */
  SUPPORT_NEW: "/support/new",

  /**
   * Authenticated support case detail.
   */
  SUPPORT_CASE: (supportCasePublicId: string) =>
    `/support/cases/${encodeURIComponent(supportCasePublicId)}`,

  /**
   * Create a Support Case associated with a specific Journey.
   */
  JOURNEY_SUPPORT_NEW: (journeyPublicId: string) =>
    `/support/new?journeyPublicId=${encodeURIComponent(journeyPublicId)}`,
} as const;

// =============================================================================
// Route Type
// =============================================================================

type AuthenticatedRouteValue =
  (typeof AUTHENTICATED_ROUTES)[keyof typeof AUTHENTICATED_ROUTES];

export type AuthenticatedRoute = Extract<
  AuthenticatedRouteValue,
  string
>;
