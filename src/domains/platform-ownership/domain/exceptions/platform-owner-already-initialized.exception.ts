import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Platform Owner Already Initialized Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an attempt is made to initialize the SisiMove Platform Owner
 * when a designated Platform Owner already exists.
 *
 * Platform Ownership supports one permanent designated owner.
 *
 * Initial ownership initialization is a one-time operation and must never
 * silently replace or overwrite an existing owner.
 */
export class PlatformOwnerAlreadyInitializedException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'sisiMove Platform Owner has already been initialized.',
  ) {
    super('PLATFORM_OWNER_ALREADY_INITIALIZED', message);
  }
}
