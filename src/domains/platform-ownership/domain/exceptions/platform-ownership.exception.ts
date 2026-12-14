import { DomainException } from '../../../../foundation/kernel/domain/domain-exception';

// -----------------------------------------------------------------------------
// Platform Ownership Exception
// -----------------------------------------------------------------------------

/**
 * Base exception for all Platform Ownership domain errors.
 *
 * Provides a consistent exception boundary for ownership-related
 * business rule violations and domain failures.
 */
export abstract class PlatformOwnershipException extends DomainException {
  protected constructor(code: string, message: string) {
    super(code, message);
  }
}
