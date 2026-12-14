import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Change Request Already Reviewed Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an attempt is made to review a Platform Ownership Change
 * Request that has already been reviewed.
 *
 * A request can only be approved or rejected while its status is PENDING.
 *
 * Prevents repeated or conflicting review operations.
 */
export class PlatformOwnershipChangeRequestAlreadyReviewedException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Platform Ownership Change Request has already been reviewed.',
  ) {
    super('PLATFORM_OWNERSHIP_CHANGE_REQUEST_ALREADY_REVIEWED', message);
  }
}
