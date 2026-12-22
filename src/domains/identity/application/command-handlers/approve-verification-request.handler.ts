// -----------------------------------------------------------------------------
// Identity — Approve Verification Request Command Handler
// -----------------------------------------------------------------------------
//
// Application orchestration for approving a Verification Request.
//
// Aggregate boundaries:
//
// VerificationAggregate
// └── VerificationRequestEntity[]
//
// AssetAggregate
//
// Verification owns request approval and accepted verification evidence.
// Asset owns Asset lifecycle and visibility.
// The application handler coordinates the two aggregates.
//
// SECURITY RULE:
//
// Only an approved PROFILE_PHOTO Asset may be made PUBLIC by this workflow.
//
// GOVERNMENT_ID and DRIVER_LICENSE Assets contain sensitive evidence and must
// remain private. Approving those requests must never publish their Assets.
//
// The handler:
// - validates the command;
// - loads the exact Verification aggregate;
// - approves the request through VerificationAggregate;
// - resolves and validates the referenced Asset;
// - changes visibility only for PROFILE_PHOTO;
// - assigns the approved photo to the matching TravellerProfile avatar;
// - saves all changed aggregates inside one UnitOfWork;
// - publishes Verification domain events through the transactional outbox.
//
// The handler does not construct or mutate VerificationRequestEntity directly,
// send notifications, or perform storage operations. TravellerProfile avatar
// assignment is performed directly through its aggregate and repository; it
// does not depend on an event consumer.
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

import UNIT_OF_WORK from '@foundation/persistence/unit-of-work.token';

// -----------------------------------------------------------------------------
// Identity — Application
// -----------------------------------------------------------------------------

import { IDENTITY_TOKENS } from '../identity.tokens';

import type { ApproveVerificationRequestCommand } from '../commands/approve-verification-request.command';

// -----------------------------------------------------------------------------
// Identity — Domain
// -----------------------------------------------------------------------------

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import type { VerificationRequestEntity } from '../../domain/entities/verification-request.entity';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

// -----------------------------------------------------------------------------
// Assets — Application / Domain
// -----------------------------------------------------------------------------

import { ASSET_TOKENS } from '../../../assets/application/asset.tokens';

import type { AssetRepository } from '../../../assets/domain/repositories/asset.repository';

import {
  AssetPublicId,
  AssetVisibility,
} from '../../../assets/domain/value-objects';

// -----------------------------------------------------------------------------
// Social — Traveller Profile
// -----------------------------------------------------------------------------

import { TRAVELLER_PROFILE_TOKENS } from '../../../social/application/traveller-profile.tokens';

import type { TravellerProfileRepository } from '../../../social/domain/repositories/traveller-profile.repository';

import {
  AvatarAssetPublicId,
  MemberPublicId,
} from '../../../social/domain/value-objects';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class ApproveVerificationRequestHandler implements CommandHandler<
  ApproveVerificationRequestCommand,
  VerificationRequestEntity
> {
  public constructor(
    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(ASSET_TOKENS.REPOSITORIES.ASSET)
    private readonly assetRepository: AssetRepository,

    @Inject(TRAVELLER_PROFILE_TOKENS.REPOSITORY)
    private readonly travellerProfileRepository: TravellerProfileRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  /**
   * Approves one pending request and coordinates any permitted Asset
   * visibility transition and TravellerProfile avatar assignment in the same
   * UnitOfWork.
   *
   * The Verification aggregate remains the authority for approval rules.
   *
   * Domain events recorded by the aggregate are published through the
   * transactional EventPublisher before the UnitOfWork commits.
   */
  public async execute(
    command: ApproveVerificationRequestCommand,
  ): Promise<VerificationRequestEntity> {
    // -------------------------------------------------------------------------
    // 1. Validate command boundary
    // -------------------------------------------------------------------------

    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Approve verification request command is required.',
      );
    }

    if (
      command.verificationPublicId === undefined ||
      command.verificationPublicId === null ||
      command.requestPublicId === undefined ||
      command.requestPublicId === null ||
      command.reviewedByPublicId === undefined ||
      command.reviewedByPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Verification, request and reviewer public IDs are required.',
      );
    }

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Verification approval correlation ID is required.',
      );
    }

    if (
      command.reviewedAt !== undefined &&
      command.reviewedAt !== null &&
      (!(command.reviewedAt instanceof Date) ||
        Number.isNaN(command.reviewedAt.getTime()))
    ) {
      throw new VerificationInvariantException(
        'Verification review timestamp must be a valid date.',
      );
    }

    // -------------------------------------------------------------------------
    // 2. Execute aggregate changes atomically
    // -------------------------------------------------------------------------
    //
    // Both repositories and the EventPublisher must resolve the same ambient
    // transaction-scoped Prisma client through PrismaTransactionContext.
    //
    // Event publication must participate in this UnitOfWork transaction.
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 3. Load the exact Verification aggregate
      // -----------------------------------------------------------------------

      const verification = await this.verificationRepository.findByPublicId(
        command.verificationPublicId,
      );

      if (verification === null) {
        throw new VerificationInvariantException(
          `Verification ${command.verificationPublicId.value} was not found.`,
        );
      }

      // -----------------------------------------------------------------------
      // 4. Approve through the aggregate boundary
      // -----------------------------------------------------------------------
      //
      // The aggregate validates request ownership and status, records approval
      // evidence, updates Verification state, and records its domain events.
      // -----------------------------------------------------------------------

      verification.approveRequest(
        command.requestPublicId,
        command.reviewedByPublicId,
        command.correlationId,
        command.reviewedAt ?? new Date(),
      );

      // -----------------------------------------------------------------------
      // 5. Resolve the request from the aggregate
      // -----------------------------------------------------------------------

      const request = verification.getRequest(command.requestPublicId);

      // -----------------------------------------------------------------------
      // 6. Resolve the Asset referenced by the approved request
      // -----------------------------------------------------------------------

      const assetPublicId = new AssetPublicId(request.assetPublicId.value);

      const asset = await this.assetRepository.findByPublicId(assetPublicId);

      if (asset === null) {
        throw new VerificationInvariantException(
          `Asset ${request.assetPublicId.value} associated with the verification request was not found.`,
        );
      }

      // -----------------------------------------------------------------------
      // 7. Validate Asset readiness and usability
      // -----------------------------------------------------------------------
      //
      // Approval must not make an incomplete, unavailable, or unusable Asset
      // eligible for the visibility transition.
      // -----------------------------------------------------------------------

      if (!asset.isReady() || !asset.isUsable()) {
        throw new VerificationInvariantException(
          `Asset ${request.assetPublicId.value} is not ready for verification approval.`,
        );
      }

      // -----------------------------------------------------------------------
      // 8. Apply the permitted Asset visibility transition and avatar update
      // -----------------------------------------------------------------------
      //
      // A profile photo is the only verification evidence that may become
      // public after approval.
      //
      // Government ID and driving licence evidence must remain private.
      // -----------------------------------------------------------------------

      if (request.type.value === 'PROFILE_PHOTO') {
        asset.changeVisibility(AssetVisibility.create('PUBLIC'));

        await this.assetRepository.save(asset);

        // ---------------------------------------------------------------------
        // 8a. Assign the approved Asset to the owning TravellerProfile
        // ---------------------------------------------------------------------
        //
        // The Identity verification's identity public ID is the member public
        // ID used by the Social TravellerProfile repository.
        //
        // This is a direct synchronous aggregate update. No domain-event
        // consumer is required to perform the avatar assignment.
        // ---------------------------------------------------------------------

        const travellerProfile =
          await this.travellerProfileRepository.findByMemberPublicId(
            new MemberPublicId(verification.identityPublicId.value),
          );

        if (travellerProfile === null) {
          throw new VerificationInvariantException(
            `Traveller profile for identity ${verification.identityPublicId.value} was not found; the profile photo cannot be assigned.`,
          );
        }

        travellerProfile.setAvatar(
          new AvatarAssetPublicId(request.assetPublicId.value),
          command.correlationId,
        );

        await this.travellerProfileRepository.save(travellerProfile);
      }

      // -----------------------------------------------------------------------
      // 9. Persist Verification aggregate
      // -----------------------------------------------------------------------
      //
      // The Verification aggregate is persisted as one unit, including the
      // approved request and all historical requests.
      // -----------------------------------------------------------------------

      await this.verificationRepository.save(verification);

      // -----------------------------------------------------------------------
      // 10. Publish aggregate domain events
      // -----------------------------------------------------------------------
      //
      // Pull events from the same aggregate instance that was approved and
      // persisted.
      //
      // The aggregate records VerificationRequestApprovedEvent during
      // approveRequest().
      //
      // EventPublisher writes the events through the transactional outbox.
      // Dispatch occurs after the surrounding UnitOfWork commits successfully.
      // -----------------------------------------------------------------------

      const domainEvents = verification.pullDomainEvents();

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }

      // -----------------------------------------------------------------------
      // 11. Return the approved aggregate-owned request
      // -----------------------------------------------------------------------

      return request;
    });
  }
}

export default ApproveVerificationRequestHandler;
