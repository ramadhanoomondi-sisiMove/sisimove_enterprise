
/**
 * sisiMove — Admin Support Case Status
 *
 * Represents the lifecycle states of a support case.
 */

export enum AdminSupportCaseStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  WAITING_FOR_MEMBER = 'WAITING_FOR_MEMBER',
  WAITING_FOR_INTERNAL_ACTION = 'WAITING_FOR_INTERNAL_ACTION',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED',
  CANCELLED = 'CANCELLED',
}
