import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Platform Owner Identity Invalid Exception
// -----------------------------------------------------------------------------

/**
 * Raised when the Identity proposed for SisiMove Platform Ownership
 * is invalid or cannot be accepted as the designated owner.
 *
 * This exception protects the ownership boundary against invalid
 * Identity references.
 */
export class PlatformOwnerIdentityInvalidException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'The Identity provided for sisiMove Platform Ownership is invalid.',
  ) {
    super('PLATFORM_OWNER_IDENTITY_INVALID', message);
  }
}
