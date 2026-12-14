// -----------------------------------------------------------------------------
// SisiMove — Platform Owner Provisioner
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Ensure the designated Platform Owner exists at application startup.
// - Keep platform ownership provisioning independent from development/test
//   seed data.
// - Create the Platform Owner through the PlatformOwnershipAggregate boundary.
// - Never replace or reset an existing Platform Owner.
// - Fail fast if the existing owner differs from protected configuration.
//
// Security responsibilities:
// - The initial owner identity comes from protected application configuration.
// - The owner identity must never be accepted from an ordinary API request.
// - Ordinary administrators and developers must not initialize, replace,
//   or reassign the Platform Owner through this provisioner.
//
// This is application-level bootstrap orchestration.
// It does NOT provide infrastructure-level protection against unrestricted
// database administrators, cloud root access, or repository owners.
// -----------------------------------------------------------------------------

import {
  Inject,
  Injectable,
  Logger,
  OnApplicationBootstrap,
} from '@nestjs/common';

// -----------------------------------------------------------------------------
// Application — Platform Ownership Tokens
// -----------------------------------------------------------------------------

import { PLATFORM_OWNERSHIP_TOKENS } from '../platform-ownership.tokens';

// -----------------------------------------------------------------------------
// Application — Configuration
// -----------------------------------------------------------------------------

import { PlatformOwnershipConfiguration } from '../../configuration/platform-ownership.configuration';

// -----------------------------------------------------------------------------
// Domain — Aggregates
// -----------------------------------------------------------------------------

import { PlatformOwnershipAggregate } from '../../domain/aggregates/platform-ownership.aggregate';

// -----------------------------------------------------------------------------
// Domain — Repositories
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Domain — Value Objects
// -----------------------------------------------------------------------------

import { PlatformOwnerIdentityPublicId } from '../../domain/value-objects';

@Injectable()
export class PlatformOwnerProvisioner implements OnApplicationBootstrap {
  private readonly logger = new Logger(PlatformOwnerProvisioner.name);

  public constructor(
    @Inject(PLATFORM_OWNERSHIP_TOKENS.REPOSITORY)
    private readonly platformOwnershipRepository: PlatformOwnershipRepository,

    private readonly configuration: PlatformOwnershipConfiguration,
  ) {}

  // ===========================================================================
  // Application Bootstrap
  // ===========================================================================

  public async onApplicationBootstrap(): Promise<void> {
    const configuredOwnerIdentityPublicId =
      this.configuration.initialOwnerIdentityPublicId;

    if (!configuredOwnerIdentityPublicId) {
      throw new Error(
        'Initial Platform Owner identity is not configured. ' +
          'Platform Ownership provisioning cannot continue.',
      );
    }

    await this.ensurePlatformOwner(configuredOwnerIdentityPublicId);

    this.logger.log('The designated Platform Owner is available.');
  }

  // ===========================================================================
  // Ensure Platform Owner
  // ===========================================================================

  private async ensurePlatformOwner(
    configuredOwnerIdentityPublicId: string,
  ): Promise<void> {
    // -------------------------------------------------------------------------
    // Construct Identity Public ID
    // -------------------------------------------------------------------------

    const ownerIdentityPublicId = new PlatformOwnerIdentityPublicId(
      configuredOwnerIdentityPublicId,
    );

    // -------------------------------------------------------------------------
    // Existing Platform Owner
    // -------------------------------------------------------------------------

    const existing = await this.platformOwnershipRepository.find();

    if (existing !== null) {
      this.validateExistingOwner(existing, configuredOwnerIdentityPublicId);

      this.logger.log(
        `Platform Owner already exists (${existing.owner.publicId.value}).`,
      );

      return;
    }

    // -------------------------------------------------------------------------
    // Create Through Domain Aggregate Boundary
    // -------------------------------------------------------------------------

    const aggregate = PlatformOwnershipAggregate.create(
      {
        ownerIdentityPublicId,
      },
      'SYSTEM_PLATFORM_OWNER_BOOTSTRAP',
    );

    // -------------------------------------------------------------------------
    // Persist
    // -------------------------------------------------------------------------

    try {
      await this.platformOwnershipRepository.create(aggregate);
    } catch (error) {
      // -----------------------------------------------------------------------
      // Multi-instance Startup Race Protection
      // -----------------------------------------------------------------------

      const concurrent = await this.platformOwnershipRepository.find();

      if (concurrent !== null) {
        this.validateExistingOwner(concurrent, configuredOwnerIdentityPublicId);

        this.logger.log(
          'Platform Owner was initialized by another application instance.',
        );

        return;
      }

      throw error;
    }

    this.logger.log(
      `Initialized Platform Owner (${aggregate.owner.publicId.value}).`,
    );
  }

  // ===========================================================================
  // Existing Owner Validation
  // ===========================================================================

  private validateExistingOwner(
    aggregate: PlatformOwnershipAggregate,
    expectedOwnerIdentityPublicId: string,
  ): void {
    if (
      aggregate.ownerIdentityPublicId.value !== expectedOwnerIdentityPublicId
    ) {
      throw new Error(
        'The existing Platform Owner does not match the protected ' +
          'initial owner configuration. Automatic replacement is prohibited.',
      );
    }

    if (aggregate.owner.version < 1) {
      throw new Error(
        'The existing Platform Owner has an invalid aggregate version.',
      );
    }
  }
}
