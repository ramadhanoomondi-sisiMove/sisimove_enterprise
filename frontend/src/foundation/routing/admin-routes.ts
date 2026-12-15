//src/foundation/routing/admin-routes.ts
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Routes
 * -----------------------------------------------------------------------------
 *
 * Canonical routes for administrative application surfaces.
 *
 * Scope:
 * - Platform overview
 * - Member and identity management
 * - Verification and trust management
 * - Journey operations
 * - Booking and boarding operations
 * - Journey completion operations
 * - Communications and messaging
 * - Financial oversight and accounting
 * - Asset management
 * - Authentication and session oversight
 * - Access control
 * - Audit and operational monitoring
 * - Support case management
 *
 * Journey Demand is intentionally excluded from this administration route
 * contract.
 *
 * This file defines URL construction only.
 *
 * It does NOT authenticate users, authorize administrators, enforce permissions,
 * perform navigation, redirect users, or fetch/mutate application data.
 *
 * -----------------------------------------------------------------------------
 */

export const ADMIN_ROUTES = {
  // ---------------------------------------------------------------------------
  // Admin Overview
  // ---------------------------------------------------------------------------

  HOME: '/admin',

  // ---------------------------------------------------------------------------
  // Member Management
  // ---------------------------------------------------------------------------

  MEMBERS: '/admin/members',

  MEMBER: (identityPublicId: string) =>
    `/admin/members/${encodeURIComponent(identityPublicId)}`,

  // ---------------------------------------------------------------------------
  // Verification Management
  // ---------------------------------------------------------------------------

  VERIFICATIONS: '/admin/verifications',

  VERIFICATION: (verificationPublicId: string) =>
    `/admin/verifications/${encodeURIComponent(verificationPublicId)}`,

  VERIFICATION_REQUESTS: '/admin/verification-requests',

  VERIFICATION_REQUEST: (verificationRequestPublicId: string) =>
    `/admin/verification-requests/${encodeURIComponent(verificationRequestPublicId)}`,

  // ---------------------------------------------------------------------------
  // Trust and Reputation
  // ---------------------------------------------------------------------------

  TRUST: '/admin/trust',

  TRUST_PROFILES: '/admin/trust/profiles',

  TRUST_PROFILE: (memberPublicId: string) =>
    `/admin/trust/profiles/${encodeURIComponent(memberPublicId)}`,

  TRUST_RATINGS: '/admin/trust/ratings',

  TRUST_REVIEWS: '/admin/trust/reviews',

  TRUST_BADGES: '/admin/trust/badges',

  TRUST_MODERATION: '/admin/trust/moderation',

  TRUST_EVENTS: '/admin/trust/events',

  // ---------------------------------------------------------------------------
  // Journey Operations
  // ---------------------------------------------------------------------------

  JOURNEYS: '/admin/journeys',

  JOURNEY: (journeyPublicId: string) =>
    `/admin/journeys/${encodeURIComponent(journeyPublicId)}`,

  // ---------------------------------------------------------------------------
  // Booking Operations
  // ---------------------------------------------------------------------------

  BOOKINGS: '/admin/bookings',

  BOOKING: (bookingPublicId: string) =>
    `/admin/bookings/${encodeURIComponent(bookingPublicId)}`,

  BOOKING_CANCELLATIONS: '/admin/bookings/cancellations',

  // ---------------------------------------------------------------------------
  // Journey Boarding
  // ---------------------------------------------------------------------------

  BOARDING: '/admin/boarding',

  BOARDING_JOURNEY: (journeyPublicId: string) =>
    `/admin/boarding/${encodeURIComponent(journeyPublicId)}`,

  // ---------------------------------------------------------------------------
  // Journey Completion
  // ---------------------------------------------------------------------------

  JOURNEY_COMPLETION: '/admin/journey-completion',

  JOURNEY_COMPLETION_DETAIL: (completionPublicId: string) =>
    `/admin/journey-completion/${encodeURIComponent(completionPublicId)}`,

  JOURNEY_COMPLETION_JOURNEY: (journeyPublicId: string) =>
    `/admin/journey-completion/${encodeURIComponent(journeyPublicId)}`,


  // ---------------------------------------------------------------------------
  // Communications
  // ---------------------------------------------------------------------------

  /**
   * Messaging control center landing page.
   * Displays messaging overview and navigation to its resource areas.
   */
  MESSAGING_HOME: '/admin/communications/messaging',

  // Conversations

  MESSAGING_CONVERSATIONS: '/admin/communications/messaging/conversations',

  MESSAGING_CONVERSATION: (conversationPublicId: string) =>
    `/admin/communications/messaging/conversations/${encodeURIComponent(conversationPublicId)}`,

  // Messages

  MESSAGING_MESSAGES: '/admin/communications/messaging/messages',

  MESSAGING_MESSAGE: (messagePublicId: string) =>
    `/admin/communications/messaging/messages/${encodeURIComponent(messagePublicId)}`,


  // ---------------------------------------------------------------------------
  // Notifications Control Center
  // ---------------------------------------------------------------------------

  /**
   * Notifications control center landing page.
   * Displays notification overview and navigation to notification resources.
   */
  NOTIFICATIONS_HOME: '/admin/communications/notifications',

  // Notifications

  NOTIFICATIONS: '/admin/communications/notifications/notifications',

  NOTIFICATION: (notificationPublicId: string) =>
    `/admin/communications/notifications/notifications/${encodeURIComponent(notificationPublicId)}`,

  // Notification Deliveries

  NOTIFICATION_DELIVERIES: '/admin/communications/notifications/deliveries',

  NOTIFICATION_DELIVERY: (deliveryPublicId: string) =>
    `/admin/communications/notifications/deliveries/${encodeURIComponent(deliveryPublicId)}`,

  // Notification Preferences

  NOTIFICATION_PREFERENCES: '/admin/communications/notifications/preferences',

  NOTIFICATION_PREFERENCE: (preferencePublicId: string) =>
    `/admin/communications/notifications/preferences/${encodeURIComponent(preferencePublicId)}`,

  // ---------------------------------------------------------------------------
  // Support Control Center
  // ---------------------------------------------------------------------------

  /**
   * Support control center landing page.
   * Displays support overview and navigation to case management.
   */
  SUPPORT_HOME: '/admin/communications/support',

  // Support Cases

  SUPPORT_CASES: '/admin/communications/support/cases',

  SUPPORT_CASE: (supportCasePublicId: string) =>
    `/admin/communications/support/cases/${encodeURIComponent(supportCasePublicId)}`,
  // ---------------------------------------------------------------------------
  // Finance Control Center
  // ---------------------------------------------------------------------------

  FINANCE_HOME: '/admin/finance',

  FINANCE_ACCOUNTS: '/admin/finance/accounts',

  FINANCE_ACCOUNT: (accountPublicId: string) =>
    `/admin/finance/accounts/${encodeURIComponent(accountPublicId)}`,

  // ---------------------------------------------------------------------------
  // Payments
  // ---------------------------------------------------------------------------

  FINANCE_PAYMENTS: '/admin/finance/payments',

  FINANCE_PAYMENT: (paymentPublicId: string) =>
    `/admin/finance/payments/${encodeURIComponent(paymentPublicId)}`,

  FINANCE_PAYMENT_ATTEMPTS: (paymentPublicId: string) =>
    `/admin/finance/payments/${encodeURIComponent(paymentPublicId)}/attempts`,

  // ---------------------------------------------------------------------------
  // Payment Methods
  // ---------------------------------------------------------------------------

  FINANCE_PAYMENT_METHODS: '/admin/finance/payment-methods',

  FINANCE_PAYMENT_METHOD: (paymentMethodPublicId: string) =>
    `/admin/finance/payment-methods/${encodeURIComponent(paymentMethodPublicId)}`,

  // ---------------------------------------------------------------------------
  // Payment Providers
  // ---------------------------------------------------------------------------

  FINANCE_PROVIDERS: '/admin/finance/providers',

  FINANCE_PROVIDER: (providerPublicId: string) =>
    `/admin/finance/providers/${encodeURIComponent(providerPublicId)}`,

  // ---------------------------------------------------------------------------
  // Transactions
  // ---------------------------------------------------------------------------

  FINANCE_TRANSACTIONS: '/admin/finance/transactions',

  FINANCE_TRANSACTION: (transactionPublicId: string) =>
    `/admin/finance/transactions/${encodeURIComponent(transactionPublicId)}`,

  // ---------------------------------------------------------------------------
  // Booking Payments
  // ---------------------------------------------------------------------------

  FINANCE_BOOKING_PAYMENTS: '/admin/finance/booking-payments',

  FINANCE_BOOKING_PAYMENT: (bookingPaymentPublicId: string) =>
    `/admin/finance/booking-payments/${encodeURIComponent(bookingPaymentPublicId)}`,

  // ---------------------------------------------------------------------------
  // Commissions
  // ---------------------------------------------------------------------------

  FINANCE_COMMISSIONS: '/admin/finance/commissions',

  // ---------------------------------------------------------------------------
  // Booking Commissions
  // ---------------------------------------------------------------------------

  FINANCE_BOOKING_COMMISSIONS: '/admin/finance/commissions/bookings',

  FINANCE_BOOKING_COMMISSION: (commissionPublicId: string) =>
    `/admin/finance/commissions/bookings/${encodeURIComponent(commissionPublicId)}`,

  // ---------------------------------------------------------------------------
  // Earning Commissions
  // ---------------------------------------------------------------------------

  FINANCE_EARNING_COMMISSIONS: '/admin/finance/commissions/earnings',

  FINANCE_EARNING_COMMISSION: (commissionPublicId: string) =>
    `/admin/finance/commissions/earnings/${encodeURIComponent(commissionPublicId)}`,

  // ---------------------------------------------------------------------------
  // Commission Rules
  // ---------------------------------------------------------------------------

  FINANCE_COMMISSION_RULES: '/admin/finance/commissions/rules',

  FINANCE_COMMISSION_RULE: (rulePublicId: string) =>
    `/admin/finance/commissions/rules/${encodeURIComponent(rulePublicId)}`,

  // ---------------------------------------------------------------------------
  // Settlements
  // ---------------------------------------------------------------------------

  FINANCE_SETTLEMENTS: '/admin/finance/settlements',

  FINANCE_SETTLEMENT: (settlementPublicId: string) =>
    `/admin/finance/settlements/${encodeURIComponent(settlementPublicId)}`,

  FINANCE_SETTLEMENT_ITEM: (
    settlementPublicId: string,
    itemPublicId: string,
  ) =>
    `/admin/finance/settlements/${encodeURIComponent(settlementPublicId)}/items/${encodeURIComponent(itemPublicId)}`,

  // ---------------------------------------------------------------------------
  // Provider Settlements
  // ---------------------------------------------------------------------------

  FINANCE_PROVIDER_SETTLEMENTS: '/admin/finance/provider-settlements',

  FINANCE_PROVIDER_SETTLEMENT: (settlementPublicId: string) =>
    `/admin/finance/provider-settlements/${encodeURIComponent(settlementPublicId)}`,

  // ---------------------------------------------------------------------------
  // Disbursements
  // ---------------------------------------------------------------------------

  FINANCE_DISBURSEMENTS: '/admin/finance/disbursements',

  FINANCE_DISBURSEMENT: (disbursementPublicId: string) =>
    `/admin/finance/disbursements/${encodeURIComponent(disbursementPublicId)}`,

  // ---------------------------------------------------------------------------
  // Withdrawals
  // ---------------------------------------------------------------------------

  FINANCE_WITHDRAWALS: '/admin/finance/withdrawals',

  FINANCE_WITHDRAWAL: (withdrawalPublicId: string) =>
    `/admin/finance/withdrawals/${encodeURIComponent(withdrawalPublicId)}`,

  // ---------------------------------------------------------------------------
  // Holds
  // ---------------------------------------------------------------------------

  FINANCE_HOLDS: '/admin/finance/holds',

  FINANCE_HOLD: (holdPublicId: string) =>
    `/admin/finance/holds/${encodeURIComponent(holdPublicId)}`,

  // ---------------------------------------------------------------------------
  // Accounting
  // ---------------------------------------------------------------------------

  /**
   * Accounting control center landing page.
   * Displays the Accounting overview and navigation to its resource areas.
   */
  FINANCE_ACCOUNTING: '/admin/finance/accounting',

  // Accounts

  FINANCE_ACCOUNTING_ACCOUNTS: '/admin/finance/accounting/accounts',

  FINANCE_ACCOUNTING_ACCOUNT: (accountPublicId: string) =>
    `/admin/finance/accounting/accounts/${encodeURIComponent(accountPublicId)}`,

  // Journals

  FINANCE_ACCOUNTING_JOURNALS: '/admin/finance/accounting/journals',

  FINANCE_ACCOUNTING_JOURNAL: (journalPublicId: string) =>
    `/admin/finance/accounting/journals/${encodeURIComponent(journalPublicId)}`,

  // Periods

  FINANCE_ACCOUNTING_PERIODS: '/admin/finance/accounting/periods',

  FINANCE_ACCOUNTING_PERIOD: (periodPublicId: string) =>
    `/admin/finance/accounting/periods/${encodeURIComponent(periodPublicId)}`,

  // Reports

  FINANCE_ACCOUNTING_REPORTS: '/admin/finance/accounting/reports',

  // ---------------------------------------------------------------------------
  // Backwards-Compatible Financial Routes
  // ---------------------------------------------------------------------------

  PAYMENTS: '/admin/payments',

  PAYMENT: (bookingPublicId: string) =>
    `/admin/payments/${encodeURIComponent(bookingPublicId)}`,

  TRANSACTIONS: '/admin/transactions',

  TRANSACTION: (transactionPublicId: string) =>
    `/admin/transactions/${encodeURIComponent(transactionPublicId)}`,

  // ---------------------------------------------------------------------------
  // Asset Management
  // ---------------------------------------------------------------------------

  ASSETS: '/admin/assets',

  ASSET: (assetPublicId: string) =>
    `/admin/assets/${encodeURIComponent(assetPublicId)}`,

  // ---------------------------------------------------------------------------
  // Authentication and Security
  // ---------------------------------------------------------------------------

  AUTHENTICATIONS: '/admin/security/authentications',

  AUTHENTICATION: (authenticationPublicId: string) =>
    `/admin/security/authentications/${encodeURIComponent(authenticationPublicId)}`,

  SESSIONS: '/admin/security/sessions',

  SESSION: (sessionPublicId: string) =>
    `/admin/security/sessions/${encodeURIComponent(sessionPublicId)}`,

  DEVICES: '/admin/security/devices',

  DEVICE: (devicePublicId: string) =>
    `/admin/security/devices/${encodeURIComponent(devicePublicId)}`,

  OTP_CHALLENGES: '/admin/security/otp-challenges',

  OTP_CHALLENGE: (challengePublicId: string) =>
    `/admin/security/otp-challenges/${encodeURIComponent(challengePublicId)}`,

  // ---------------------------------------------------------------------------
  // Recovery Management
  // ---------------------------------------------------------------------------

  RECOVERIES: '/admin/security/recoveries',

  RECOVERY: (recoveryPublicId: string) =>
    `/admin/security/recoveries/${encodeURIComponent(recoveryPublicId)}`,

  // ---------------------------------------------------------------------------
  // Access Control
  // ---------------------------------------------------------------------------

  /**
   * User identity administration.
   *
   * Manages identity records and their lifecycle independently
   * from authentication and member-facing profile management.
   */
  IDENTITIES: '/admin/access-control/identities',

  IDENTITY: (identityPublicId: string) =>
    `/admin/access-control/identities/${encodeURIComponent(identityPublicId)}`,

  // Permissions

  PERMISSIONS: '/admin/access-control/permissions',

  PERMISSION: (permissionPublicId: string) =>
    `/admin/access-control/permissions/${encodeURIComponent(permissionPublicId)}`,

  // Roles

  ROLES: '/admin/access-control/roles',

  ROLE: (rolePublicId: string) =>
    `/admin/access-control/roles/${encodeURIComponent(rolePublicId)}`,

  // Role Permissions

  ROLE_PERMISSIONS: '/admin/access-control/role-permissions',

  ROLE_PERMISSION: (rolePermissionPublicId: string) =>
    `/admin/access-control/role-permissions/${encodeURIComponent(rolePermissionPublicId)}`,

  // Identity Role Assignments — retained for existing integrations.

  IDENTITY_ROLES: '/admin/access-control/assignments',

  IDENTITY_ROLE: (identityRolePublicId: string) =>
    `/admin/access-control/assignments/${encodeURIComponent(identityRolePublicId)}`,


  // ---------------------------------------------------------------------------
  // Platform Ownership
  // ---------------------------------------------------------------------------

  /**
   * Platform ownership overview.
   */
  PLATFORM_OWNERSHIP: '/admin/platform-ownership',

  /**
   * Platform ownership change request directory.
   */
  PLATFORM_OWNERSHIP_CHANGE_REQUESTS:
    '/admin/platform-ownership/change-requests',

  /**
   * Individual platform ownership change request.
   */
  PLATFORM_OWNERSHIP_CHANGE_REQUEST: (publicId: string) =>
    `/admin/platform-ownership/change-requests/${encodeURIComponent(publicId)}`,

  /**
   * Platform ownership audit event directory.
   */
  PLATFORM_OWNERSHIP_AUDIT_EVENTS:
    '/admin/platform-ownership/audit-events',

    
  // ---------------------------------------------------------------------------
  // Audit and Operational Monitoring
  // ---------------------------------------------------------------------------


  // ---------------------------------------------------------------------------
  // Audit and Operational Monitoring
  // ---------------------------------------------------------------------------

  /**
   * Audit Log overview.
   *
   * Displays audit statistics, recent events and security information.
   */
  AUDIT_LOG: '/admin/audit-log',

  /**
   * Audit event directory.
   *
   * Displays searchable and filterable audit events.
   */
  AUDIT_LOG_EVENTS: '/admin/audit-log/events',

  /**
   * Individual audit event details.
   */
  AUDIT_LOG_EVENT: (auditEventPublicId: string) =>
    `/admin/audit-log/events/${encodeURIComponent(auditEventPublicId)}`,

  /**
   * Audit Log statistics.
   */
  AUDIT_LOG_STATISTICS: '/admin/audit-log/statistics',

  /**
   * Audit Log export.
   */
  AUDIT_LOG_EXPORT: '/admin/audit-log/export',
} as const;

// -----------------------------------------------------------------------------
// Route Type
// -----------------------------------------------------------------------------

type AdminRouteValue =
  (typeof ADMIN_ROUTES)[keyof typeof ADMIN_ROUTES];

export type AdminRoute = Extract<AdminRouteValue, string>;
