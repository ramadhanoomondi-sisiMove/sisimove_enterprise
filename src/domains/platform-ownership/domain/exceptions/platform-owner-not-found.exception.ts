import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Platform Owner Not Found Exception
// -----------------------------------------------------------------------------

/**
 * Raised when the designated SisiMove Platform Owner cannot be found.
 *
 * This exception indicates that no valid Platform Owner record could be
 * retrieved for the requested ownership operation.
 */
export class PlatformOwnerNotFoundException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'sisiMove Platform Owner was not found.',
  ) {
    super('PLATFORM_OWNER_NOT_FOUND', message);
  }
}
