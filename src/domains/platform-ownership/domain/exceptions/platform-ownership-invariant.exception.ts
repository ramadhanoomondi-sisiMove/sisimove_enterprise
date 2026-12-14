import { PlatformOwnershipException } from './platform-ownership.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Invariant Exception
// -----------------------------------------------------------------------------

/**
 * Raised when a fundamental Platform Ownership domain invariant is violated.
 *
 * Platform Ownership invariants include:
 *
 * - Exactly one designated primary Platform Owner must exist.
 * - The primary ownership record must not be duplicated.
 * - The designated owner must have a valid Identity reference.
 * - Ordinary operations must not remove or replace the designated owner.
 * - Ownership transfers must follow the protected transfer procedure.
 * - Ownership records must remain internally consistent.
 *
 * This exception indicates a violation of a fundamental ownership rule
 * that must not be silently ignored or automatically corrected.
 */
export class PlatformOwnershipInvariantException extends PlatformOwnershipException {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    message: string = 'A Platform Ownership domain invariant has been violated.',
  ) {
    super('PLATFORM_OWNERSHIP_INVARIANT_VIOLATION', message);
  }
}
