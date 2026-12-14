import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Platform Owner Identity Inactive Exception
// -----------------------------------------------------------------------------

/**
 * Raised when the Identity proposed for SisiMove Platform Ownership
 * exists but is not active.
 *
 * An inactive Identity cannot be accepted as the designated Platform Owner
 * during initial ownership provisioning or a controlled ownership transfer.
 */
export class PlatformOwnerIdentityInactiveException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'The Identity designated for SisiMove Platform Ownership is inactive.',
  ) {
    super('PLATFORM_OWNER_IDENTITY_INACTIVE', message);
  }
}
