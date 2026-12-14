import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Platform Owner Cannot Be Replaced Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an operation attempts to replace the designated SisiMove
 * Platform Owner outside the authorized ownership transfer procedure.
 *
 * The designated owner cannot be replaced through ordinary administrative,
 * Identity management or role management operations.
 *
 * Ownership replacement is permitted only through the separately
 * authorized and audited ownership transfer or recovery process.
 */
export class PlatformOwnerCannotBeReplacedException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'The designated SisiMove Platform Owner cannot be replaced outside the authorized ownership transfer procedure.',
  ) {
    super('PLATFORM_OWNER_CANNOT_BE_REPLACED', message);
  }
}
