/**
 * Presentation-level role lifecycle status.
 *
 * The backend represents lifecycle state using isActive.
 * This enum is not a separate backend response property.
 */
export enum AdminRoleStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}