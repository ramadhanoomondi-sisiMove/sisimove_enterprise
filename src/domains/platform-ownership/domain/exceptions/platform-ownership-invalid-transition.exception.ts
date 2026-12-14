import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Invalid Transition Exception
// -----------------------------------------------------------------------------

/**
 * Raised when an invalid lifecycle transition is attempted on a
 * Platform Ownership Change Request.
 *
 * Ownership change requests must follow the permitted lifecycle:
 *
 * PENDING
 *   -> APPROVED
 *   -> REJECTED
 *   -> CANCELLED
 *   -> EXPIRED
 *
 * APPROVED
 *   -> COMPLETED
 *
 * REJECTED, CANCELLED, EXPIRED and COMPLETED are terminal states.
 *
 * Approval does not independently complete an ownership transfer.
 */
export class PlatformOwnershipInvalidTransitionException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'Invalid Platform Ownership Change Request status transition.',
  ) {
    super('PLATFORM_OWNERSHIP_INVALID_TRANSITION', message);
  }
}
