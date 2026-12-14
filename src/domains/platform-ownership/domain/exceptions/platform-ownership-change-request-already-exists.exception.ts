import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Change Request Already Exists Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an ownership change request cannot be created because
 * an equivalent pending request already exists.
 *
 * Prevents duplicate pending requests for the same ownership transition
 * from being created concurrently or through repeated submissions.
 */
export class PlatformOwnershipChangeRequestAlreadyExistsException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'An equivalent Platform Ownership Change Request already exists.',
  ) {
    super('PLATFORM_OWNERSHIP_CHANGE_REQUEST_ALREADY_EXISTS', message);
  }
}
