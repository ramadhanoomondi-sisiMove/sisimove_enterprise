import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Change Request Not Found Exception
// -----------------------------------------------------------------------------

/**
 * Raised when a Platform Ownership Change Request cannot be found.
 *
 * Indicates that the requested ownership change record does not exist
 * or cannot be retrieved using the supplied public identifier.
 */
export class PlatformOwnershipChangeRequestNotFoundException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Platform Ownership Change Request was not found.',
  ) {
    super('PLATFORM_OWNERSHIP_CHANGE_REQUEST_NOT_FOUND', message);
  }
}
