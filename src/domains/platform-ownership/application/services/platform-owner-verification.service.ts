// -----------------------------------------------------------------------------
// SisiMove — Platform Owner Verification Service
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Verify that a proposed Platform Owner Identity exists.
// - Verify that the Identity is ACTIVE.
// - Reject nonexistent or inactive Identity records.
// - Preserve the Identity bounded-context boundary through its repository
//   contract and public identifier.
//
// Security responsibilities:
// - Only an existing, ACTIVE Identity may be designated as Platform Owner.
// - Pending, suspended, and closed Identities are not eligible.
// - This service does not grant ownership permissions.
// - This service does not modify Identity records.
//
// This is an application-level Identity verification service.
// It does NOT access Prisma or perform authentication.
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Identity — Application Tokens
// -----------------------------------------------------------------------------

import { IDENTITY_TOKENS } from '../../../identity/application/identity.tokens';

// -----------------------------------------------------------------------------
// Identity — Domain Repository
// -----------------------------------------------------------------------------

import type { IdentityRepository } from '../../../identity/domain/repositories/identity.repository';

// -----------------------------------------------------------------------------
// Identity — Value Objects
// -----------------------------------------------------------------------------

import { IdentityPublicId } from '../../../identity/domain/value-objects/identity-public-id.vo';

// -----------------------------------------------------------------------------
// Platform Ownership — Domain Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnerIdentityInvalidException } from '../../domain/exceptions/platform-owner-identity-invalid.exception';

import { PlatformOwnerIdentityInactiveException } from '../../domain/exceptions/platform-owner-identity-inactive.exception';

// -----------------------------------------------------------------------------
// Platform Ownership — Value Objects
// -----------------------------------------------------------------------------

import { PlatformOwnerIdentityPublicId } from '../../domain/value-objects/platform-owner-identity-public-id.vo';

// =============================================================================
// Service
// =============================================================================

@Injectable()
export class PlatformOwnerVerificationService {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.IDENTITY)
    private readonly identityRepository: IdentityRepository,
  ) {}

  // ===========================================================================
  // Verify Active Identity
  // ===========================================================================

  /**
   * Verifies that an Identity exists and is ACTIVE.
   *
   * The Platform Ownership bounded context retains its own Identity Public ID
   * value object. The value is translated into the Identity bounded context's
   * IdentityPublicId before repository lookup.
   *
   * @param identityPublicId Identity proposed for Platform Owner designation.
   *
   * @throws PlatformOwnerIdentityInvalidException
   *         When the Identity does not exist.
   *
   * @throws PlatformOwnerIdentityInactiveException
   *         When the Identity exists but is not ACTIVE.
   */
  public async verifyActiveIdentity(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // Validate Input
    // -------------------------------------------------------------------------

    if (!(identityPublicId instanceof PlatformOwnerIdentityPublicId)) {
      throw new PlatformOwnerIdentityInvalidException(
        'A valid Platform Owner Identity Public ID is required.',
      );
    }

    // -------------------------------------------------------------------------
    // Translate Cross-Domain Identity Reference
    // -------------------------------------------------------------------------

    const identityReference = new IdentityPublicId(identityPublicId.value);

    // -------------------------------------------------------------------------
    // Resolve Identity
    // -------------------------------------------------------------------------

    const identity =
      await this.identityRepository.findByPublicId(identityReference);

    if (identity === null) {
      throw new PlatformOwnerIdentityInvalidException(
        `Identity "${identityPublicId.value}" does not exist.`,
      );
    }

    // -------------------------------------------------------------------------
    // Verify Identity Lifecycle Status
    // -------------------------------------------------------------------------

    if (!identity.isActive()) {
      throw new PlatformOwnerIdentityInactiveException(
        `Identity "${identityPublicId.value}" is not ACTIVE. ` +
          `Current status: "${identity.status.value}".`,
      );
    }
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default PlatformOwnerVerificationService;
