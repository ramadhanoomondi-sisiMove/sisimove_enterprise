import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Change Request Expired Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an operation is attempted on an expired Platform Ownership
 * Change Request.
 *
 * An expired request cannot be approved, rejected, cancelled or completed.
 *
 * Expiration prevents an outdated ownership authorization from being used
 * to complete a transfer.
 */
export class PlatformOwnershipChangeRequestExpiredException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Platform Ownership Change Request has expired.',
  ) {
    super('PLATFORM_OWNERSHIP_CHANGE_REQUEST_EXPIRED', message);
  }
}
