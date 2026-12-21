// -----------------------------------------------------------------------------
// Identity — Grant Member Verification Command Handler
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';
import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { GrantMemberVerificationCommand } from '../commands/grant-member-verification.command';

import type { VerificationAggregate } from '../../domain/aggregates/verification.aggregate';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import type { IdentityRepository } from '../../domain/repositories/identity.repository';

import type { RoleRepository } from '../../domain/repositories/role.repository';

import { IdentityRoleRolePublicId, RoleCode } from '../../domain/value-objects';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// =============================================================================
// Handler
// =============================================================================

/**
 * Grants MEMBER verification to an existing Verification aggregate and ensures
 * that the target Identity has the corresponding active MEMBER role.
 *
 * Transaction boundary:
 *
 * UnitOfWork
 * ├── Load Verification aggregate
 * ├── Load Identity aggregate
 * ├── Resolve MEMBER role
 * ├── VerificationAggregate.grantMemberVerification()
 * ├── VerificationRepository.save()
 * ├── IdentityAggregate.assignRole() when required
 * ├── IdentityRepository.save() when required
 * └── Reload Verification aggregate
 *
 * Both aggregate changes commit together or roll back together.
 *
 * Domain rules remain inside their respective aggregates. This handler
 * coordinates the cross-aggregate application workflow.
 */
@Injectable()
export class GrantMemberVerificationHandler implements CommandHandler<
  GrantMemberVerificationCommand,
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
    command: GrantMemberVerificationCommand,
  ): Promise<VerificationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Validate command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Grant member verification command is required.',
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
        'Verification request public ID is required for MEMBER verification.',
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
      // 2.2 Resolve the existing MEMBER role
      // -----------------------------------------------------------------------

      const memberRole = await this.roleRepository.findByCode(
        RoleCode.create('MEMBER'),
      );

      if (memberRole === null) {
        throw new VerificationInvariantException(
          'The MEMBER role does not exist and must be provisioned before granting MEMBER verification.',
        );
      }

      if (!memberRole.canBeAssigned()) {
        throw new VerificationInvariantException(
          'The MEMBER role is inactive or cannot currently be assigned.',
        );
      }

      const memberRolePublicId = new IdentityRoleRolePublicId(
        memberRole.publicId.value,
      );

      // -----------------------------------------------------------------------
      // 2.3 Load and validate Identity aggregate
      // -----------------------------------------------------------------------

      const identity = await this.identityRepository.findByPublicId(
        command.identityPublicId,
      );

      if (identity === null) {
        throw new VerificationInvariantException(
          `Identity ${command.identityPublicId.value} was not found while granting MEMBER verification.`,
        );
      }

      if (!identity.publicId.equals(command.identityPublicId)) {
        throw new VerificationInvariantException(
          'The loaded Identity does not match the requested identity.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.4 Grant MEMBER verification through its aggregate
      // -----------------------------------------------------------------------

      verification.grantMemberVerification(
        command.verificationRequestPublicId,
        command.reviewedByPublicId,
        command.correlationId,
        command.verifiedAt,
        command.expiresAt,
      );

      await this.verificationRepository.save(verification);

      // -----------------------------------------------------------------------
      // 2.5 Ensure Identity has an active MEMBER role
      // -----------------------------------------------------------------------

      const alreadyHasMemberRole = identity.hasRole(memberRolePublicId);

      if (!alreadyHasMemberRole) {
        // Role assignment remains an Identity aggregate responsibility.
        //
        // If a previous assignment was revoked or expired, the aggregate
        // determines whether a new assignment is valid.

        identity.assignRole(
          memberRolePublicId,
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
          'Verification could not be reloaded after granting MEMBER verification.',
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

export default GrantMemberVerificationHandler;
