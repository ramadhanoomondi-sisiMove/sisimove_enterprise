
import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Platform Owner Cannot Be Removed Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an operation attempts to remove the designated SisiMove
 * Platform Owner.
 *
 * The designated Platform Owner is protected from ordinary removal
 * operations, including administrative account-management operations.
 *
 * Ownership removal must never occur through ordinary application
 * workflows.
 */
export class PlatformOwnerCannotBeRemovedException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'The designated sisiMove Platform Owner cannot be removed.',
  ) {
    super('PLATFORM_OWNER_CANNOT_BE_REMOVED', message);
  }
}
