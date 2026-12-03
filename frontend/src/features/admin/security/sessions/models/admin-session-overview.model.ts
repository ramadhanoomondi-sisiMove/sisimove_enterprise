
import type { AdminSessionStatus } from './admin-session.enums';

/**
 * Session status distribution.
 */
export interface AdminSessionStatusCount {
  readonly status: AdminSessionStatus;
  readonly count: number;
  readonly percentage: number;
}

/**
 * Session activity summary.
 */
export interface AdminSessionActivitySummary {
  readonly totalSessions: number;

  readonly activeSessions: number;

  readonly recentlyActiveSessions: number;

  readonly inactiveSessions: number;
}

/**
 * Session expiry summary.
 */
export interface AdminSessionExpirySummary {
  readonly expiredSessions: number;

  readonly expiringSoonSessions: number;

  readonly nextExpiringAt?: string;
}

/**
 * Session overview model.
 *
 * These metrics are derived client-side from the sessions loaded
 * through the Sessions API. They are not returned by a dedicated
 * backend overview endpoint.
 */
export interface AdminSessionOverview {
  readonly totalSessions: number;

  readonly activeSessions: number;

  readonly expiredSessions: number;

  readonly revokedSessions: number;

  readonly statusDistribution: readonly AdminSessionStatusCount[];

  readonly activity: AdminSessionActivitySummary;

  readonly expiry: AdminSessionExpirySummary;

  readonly lastUpdatedAt?: string;
}
