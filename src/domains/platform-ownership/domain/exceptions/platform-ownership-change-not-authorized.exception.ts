import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Ownership Change Not Authorized Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an actor attempts to perform a Platform Ownership operation
 * without the required authorization.
 *
 * Ordinary administrators, developers and application users cannot
 * independently modify, transfer or replace the designated Platform Owner.
 *
 * Ownership changes must follow the separately authorized and audited
 * ownership transfer or recovery procedure.
 */
export class PlatformOwnershipChangeNotAuthorizedException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'The requested Platform Ownership operation is not authorized.',
  ) {
    super('PLATFORM_OWNERSHIP_CHANGE_NOT_AUTHORIZED', message);
  }
}
