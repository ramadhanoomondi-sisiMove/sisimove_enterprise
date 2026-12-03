
/**
 * Session lifecycle status values.
 *
 * These values mirror the backend Prisma SessionStatus enum.
 */
export enum AdminSessionStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  REVOKED = 'REVOKED',
}

/**
 * Session revocation reasons.
 *
 * These values mirror the backend SessionRevocationReason enum.
 */
export enum AdminSessionRevocationReason {
  USER_LOGOUT = 'USER_LOGOUT',
  PASSWORD_CHANGED = 'PASSWORD_CHANGED',
  PASSWORD_RESET = 'PASSWORD_RESET',
  ACCOUNT_LOCKED = 'ACCOUNT_LOCKED',
  ACCOUNT_DISABLED = 'ACCOUNT_DISABLED',
  DEVICE_REVOKED = 'DEVICE_REVOKED',
  TOKEN_REUSE = 'TOKEN_REUSE',
  SESSION_EXPIRED = 'SESSION_EXPIRED',
  SYSTEM = 'SYSTEM',
}

/**
 * Supported Session administration operations.
 */
export enum AdminSessionOperation {
  REVOKE = 'revoke',
  EXPIRE = 'expire',
}

/**
 * Permissions enforced by the Sessions backend controller.
 */
export enum AdminSessionPermission {
  READ = 'session:read',
  CREATE = 'session:create',
  REVOKE = 'session:revoke',
  EXPIRE = 'session:expire',
}
