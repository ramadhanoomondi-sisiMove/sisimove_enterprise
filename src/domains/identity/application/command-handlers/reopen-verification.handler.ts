// -----------------------------------------------------------------------------
// Identity — Reopen Verification Command Handler
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';
import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { ReopenVerificationCommand } from '../commands/reopen-verification.command';

import type { VerificationAggregate } from '../../domain/aggregates/verification.aggregate';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// =============================================================================
// Handler
// =============================================================================

/**
 * Reopens an existing Verification aggregate, persists the transition,
 * reloads the saved aggregate, and returns it for the REST response.
 *
 * Application orchestration:
 *
 * UnitOfWork
 * ├── Load Verification aggregate
 * ├── VerificationAggregate.reopen()
 * ├── VerificationRepository.save()
 * └── Reload Verification aggregate
 *
 * Historical VerificationRequest entities remain owned by the aggregate.
 * Lifecycle rules remain inside VerificationAggregate.
 */
@Injectable()
export class ReopenVerificationHandler implements CommandHandler<
  ReopenVerificationCommand,
  VerificationAggregate
> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,
  ) {}

  // ---------------------------------------------------------------------------
  // Execute
  // ---------------------------------------------------------------------------

  public async execute(
    command: ReopenVerificationCommand,
  ): Promise<VerificationAggregate> {
    // -------------------------------------------------------------------------
    // 1. Validate command
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Reopen verification command is required.',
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
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification correlation ID is required.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Execute the reopening workflow atomically
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 2.1 Load the existing aggregate
      // -----------------------------------------------------------------------

      const aggregate = await this.verificationRepository.findByPublicId(
        command.verificationPublicId,
      );

      if (aggregate === null) {
        throw new VerificationInvariantException(
          `Verification ${command.verificationPublicId.value} was not found.`,
        );
      }

      // Preserve aggregate identity for the post-save integrity check.
      const verificationPublicId = aggregate.publicId;

      // -----------------------------------------------------------------------
      // 2.2 Apply lifecycle transition through the aggregate
      // -----------------------------------------------------------------------

      // The domain determines whether the current verification status
      // is eligible for reopening.
      aggregate.reopen(command.correlationId, command.reopenedAt);

      // -----------------------------------------------------------------------
      // 2.3 Persist the complete aggregate
      // -----------------------------------------------------------------------

      await this.verificationRepository.save(aggregate);

      // -----------------------------------------------------------------------
      // 2.4 Reload persisted aggregate
      // -----------------------------------------------------------------------

      const savedAggregate =
        await this.verificationRepository.findByPublicId(verificationPublicId);

      if (savedAggregate === null) {
        throw new VerificationInvariantException(
          'Verification could not be reloaded after reopening.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.5 Verify aggregate identity
      // -----------------------------------------------------------------------

      if (!savedAggregate.publicId.equals(verificationPublicId)) {
        throw new VerificationInvariantException(
          'The reloaded verification does not match the reopened verification.',
        );
      }

      // -----------------------------------------------------------------------
      // 2.6 Return the persisted aggregate
      // -----------------------------------------------------------------------

      return savedAggregate;
    });
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ReopenVerificationHandler;
