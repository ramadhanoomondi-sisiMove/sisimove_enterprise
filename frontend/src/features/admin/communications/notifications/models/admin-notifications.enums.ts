
/* -----------------------------------------------------------------------------
 * SisiMove — Admin Notifications Enums
 * -----------------------------------------------------------------------------
 *
 * Shared notification enums aligned with backend domain values.
 *
 * These values must remain consistent with the backend Prisma enums.
 *
 * -------------------------------------------------------------------------- */

/**
 * Notification category.
 */
export enum AdminNotificationType {
  JOURNEY = 'JOURNEY',
  BOOKING = 'BOOKING',
  PAYMENT = 'PAYMENT',
  WALLET = 'WALLET',
  TRUST = 'TRUST',
  VERIFICATION = 'VERIFICATION',
  MESSAGE = 'MESSAGE',
  SUPPORT = 'SUPPORT',
  SYSTEM = 'SYSTEM',
}

/**
 * Notification priority.
 */
export enum AdminNotificationPriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL',
}

/**
 * Overall notification lifecycle status.
 */
export enum AdminNotificationStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  READ = 'READ',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

/**
 * Notification delivery channel.
 */
export enum AdminNotificationChannel {
  IN_APP = 'IN_APP',
  PUSH = 'PUSH',
  EMAIL = 'EMAIL',
  SMS = 'SMS',
}

/**
 * Individual delivery lifecycle status.
 */
export enum AdminNotificationDeliveryStatus {
  PENDING = 'PENDING',
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}
