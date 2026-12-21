// -----------------------------------------------------------------------------
// Identity — Grant Driver Verification Command Handler
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';
import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { GrantDriverVerificationCommand } from '../commands/grant-driver-verification.command';

import type { VerificationAggregate } from '../../domain/aggregates/verification.aggregate';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import type { IdentityRepository } from '../../domain/repositories/identity.repository';

import type { RoleRepository } from '../../domain/repositories/role.repository';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

import { IdentityRoleRolePublicId, RoleCode } from '../../domain/value-objects';

// =============================================================================
// Handler
// =============================================================================

/**
 * Grants DRIVER verification to an existing identity and ensures that the
 * Identity has the corresponding active DRIVER role.
 *
 * Application orchestration:
 *
 * UnitOfWork
 * ├── Load Verification aggregate
 * ├── Load Identity aggregate
 * ├── Resolve DRIVER role
 * ├── VerificationAggregate.grantDriverVerification()
 * ├── IdentityAggregate.assignRole() when required
 * ├── VerificationRepository.save()
 * ├── IdentityRepository.save() when required
 * └── Reload Verification aggregate
 *
 * Verification and Identity retain their own aggregate boundaries.
 *
 * Both aggregate changes commit together or roll back together.
 */
@Injectable()
export class GrantDriverVerificationHandler implements CommandHandler<
  GrantDriverVerificationCommand,
  VerificationAggregate
> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(IDENTITY_TOKENS.REPOSITORIES.IDENTITY)
    private readonly identityRepository: IdentityRepository,

    @Inject(IDENTITY_TOKENS.REPOSITORIES.ROLE)
    private readonly roleRepository: RoleRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(
    command: GrantDriverVerificationCommand,
  ): Promise<VerificationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Validate command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Grant driver verification command is required.',
      );
    }

    if (
      command.identityPublicId === undefined ||
      command.identityPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification identity public ID is required.',
      );
    }

    if (
      command.verificationPublicId === undefined ||
      command.verificationPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification public ID is required.',
      );
    }

    if (
      command.verificationRequestPublicId === undefined ||
      command.verificationRequestPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification request public ID is required for DRIVER verification.',
      );
    }

    if (
      command.reviewedByPublicId === undefined ||
      command.reviewedByPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification reviewer public ID is required.',
      );
    }

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification correlation ID is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Execute the cross-aggregate workflow atomically
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 2.1 Load and validate Verification aggregate
      // -----------------------------------------------------------------------

      const verification =
        await this.verificationRepository.findByIdentityPublicId(
          command.identityPublicId,
        );

      if (verification === null) {
        throw new VerificationInvariantException(
          `Verification was not found for identity ${command.identityPublicId.value}.`,
        );
      }

      if (!verification.publicId.equals(command.verificationPublicId)) {
        throw new VerificationInvariantException(
          `Verification ${command.verificationPublicId.value} does not belong to identity ${command.identityPublicId.value}.`,
        );
      }

      // -----------------------------------------------------------------------
      // 2.2 Load and validate Identity aggregate
      // -----------------------------------------------------------------------

      const identity = await this.identityRepository.findByPublicId(
        command.identityPublicId,
      );

      if (identity === null) {
        throw new VerificationInvariantException(
          `Identity ${command.identityPublicId.value} was not found.`,
        );
      }

      if (!identity.publicId.equals(command.identityPublicId)) {
        throw new VerificationInvariantException(
          'The loaded Identity does not match the requested identity.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.3 Resolve the existing DRIVER role
      // -----------------------------------------------------------------------

      const driverRole = await this.roleRepository.findByCode(
        RoleCode.create('DRIVER'),
      );

      if (driverRole === null) {
        throw new VerificationInvariantException(
          'The DRIVER role has not been configured.',
        );
      }

      if (!driverRole.canBeAssigned()) {
        throw new VerificationInvariantException(
          'The DRIVER role is inactive or cannot currently be assigned.',
        );
      }

      const driverRolePublicId = new IdentityRoleRolePublicId(
        driverRole.publicId.value,
      );

      // -----------------------------------------------------------------------
      // 2.4 Grant DRIVER verification through Verification aggregate
      // -----------------------------------------------------------------------

      verification.grantDriverVerification(
        command.verificationRequestPublicId,
        command.reviewedByPublicId,
        command.correlationId,
        command.verifiedAt,
        command.expiresAt,
      );

      await this.verificationRepository.save(verification);

      // -----------------------------------------------------------------------
      // 2.5 Ensure Identity has an active DRIVER role
      // -----------------------------------------------------------------------

      const alreadyHasDriverRole = identity.hasRole(driverRolePublicId);

      if (!alreadyHasDriverRole) {
        // IdentityAggregate owns role assignment, including duplicate-role
        // protection and role-assignment lifecycle rules.

        identity.assignRole(
          driverRolePublicId,
          command.correlationId,
          command.reviewedByPublicId,
        );

        await this.identityRepository.save(identity);
      }

      // -----------------------------------------------------------------------
      // 2.6 Reload persisted Verification
      // -----------------------------------------------------------------------

      const savedVerification =
        await this.verificationRepository.findByIdentityPublicId(
          command.identityPublicId,
        );

      if (savedVerification === null) {
        throw new VerificationInvariantException(
          'Verification could not be reloaded after granting DRIVER verification.',
        );
      }

      if (!savedVerification.publicId.equals(command.verificationPublicId)) {
        throw new VerificationInvariantException(
          'The reloaded verification does not match the requested verification.',
        );
      }

      return savedVerification;
    });
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GrantDriverVerificationHandler;
