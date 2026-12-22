// -----------------------------------------------------------------------------
// Verification Request — Submit Handler
// -----------------------------------------------------------------------------
//
// Application orchestrator for user-facing verification evidence submission.
//
// Workflow:
//
// 1. Validate the submission command.
// 2. Resolve and validate Asset metadata.
// 3. Upload one private Asset through UploadAssetHandler.
// 4. Start the application UnitOfWork.
// 5. Resolve or create the Verification aggregate through its command handler.
// 6. Create and submit the VerificationRequest through its command handler.
// 7. For PROFILE_PHOTO only, link the same Asset to TravellerProfile.avatar.
// 8. Reload and return the complete Verification aggregate.
//
// Transaction boundary:
//
// - Physical storage upload occurs before the database transaction.
// - Verification creation, request creation, avatar linking, and final reload
//   occur inside one UnitOfWork.
// - Domain-event publication is delegated to the aggregate-mutating command
//   handlers and participates in the ambient UnitOfWork transaction.
// - The transactional outbox makes the events available for dispatch only
//   after the UnitOfWork commits successfully.
//
// The storage upload cannot participate in the Prisma transaction. If the
// database transaction fails after upload, the Asset remains private and may
// require a separate Asset cleanup/compensation workflow. This handler does
// not pretend that an external storage operation can be rolled back by Prisma.
//
// Aggregate boundaries:
//
// - AssetAggregate owns Asset metadata, ownership, storage lifecycle, and
//   visibility.
// - VerificationAggregate owns VerificationRequest and evidence review state.
// - TravellerProfile aggregate owns its avatar reference.
//
// This handler coordinates existing application handlers. It does not
// construct or mutate any of those aggregates or their entities directly.
//
// Domain-event ownership:
//
// - CreateVerificationHandler publishes VerificationCreatedEvent when a new
//   Verification aggregate is created.
// - CreateVerificationRequestHandler publishes
//   VerificationRequestCreatedEvent and VerificationRequestSubmittedEvent.
// - This orchestrator does not pull or publish domain events itself.
//
// IMPORTANT PRIVACY RULE:
//
// All verification Assets are uploaded PRIVATE.
// Only an approved PROFILE_PHOTO may later be made PUBLIC by the approval
// workflow. GOVERNMENT_ID and DRIVER_LICENSE Assets remain private.
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';
import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

import UNIT_OF_WORK from '@foundation/persistence/unit-of-work.token';

// -----------------------------------------------------------------------------
// Assets — Application
// -----------------------------------------------------------------------------

import { ASSET_TOKENS } from '../../../assets/application/asset.tokens';
import { UploadAssetCommand } from '../../../assets/application/commands/upload-asset.command';
import type { UploadAssetHandler } from '../../../assets/application/command-handlers/upload-asset.handler';

// -----------------------------------------------------------------------------
// Assets — Domain
// -----------------------------------------------------------------------------

import {
  AssetBucket,
  AssetCategory,
  AssetMimeType,
  AssetObjectKey,
  AssetOriginalFilename,
  AssetSizeBytes,
  AssetStorageProvider,
  AssetType,
  AssetVisibility,
} from '../../../assets/domain/value-objects';

// -----------------------------------------------------------------------------
// Identity — Application
// -----------------------------------------------------------------------------

import { IDENTITY_TOKENS } from '../identity.tokens';

import { CreateVerificationCommand } from '../commands/create-verification.command';
import { CreateVerificationRequestCommand } from '../commands/create-verification-request.command';
import { SubmitVerificationRequestCommand } from '../commands/submit-verification-request.command';

import type { CreateVerificationHandler } from './create-verification.handler';
import type { CreateVerificationRequestHandler } from './create-verification-request.handler';

// -----------------------------------------------------------------------------
// Social — Application
// -----------------------------------------------------------------------------

import { TRAVELLER_PROFILE_TOKENS } from '../../../social/application/traveller-profile.tokens';

import { ChangeTravellerProfileAvatarCommand } from '../../../social/application/commands';
import { GetTravellerProfileByMemberPublicIdQuery } from '../../../social/application/queries';

import type { ChangeTravellerProfileAvatarHandler } from '../../../social/application/handlers';
import type { GetTravellerProfileByMemberPublicIdQueryHandler } from '../../../social/application/query-handlers';

// -----------------------------------------------------------------------------
// Verification — Domain
// -----------------------------------------------------------------------------

import type { VerificationAggregate } from '../../domain/aggregates/verification.aggregate';

import type { VerificationRepository } from '../../domain/repositories/verification.repository';

import { VerificationInvariantException } from '../../domain/exceptions/verification-invariant.exception';

import {
  VerificationRequestAssetPublicId,
  VerificationRequestType,
} from '../../domain/value-objects';

// =============================================================================
// Result
// =============================================================================

export interface SubmitVerificationRequestResult {
  readonly verification: VerificationAggregate;
  readonly assetPublicId: string;
}

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class SubmitVerificationRequestHandler implements CommandHandler<
  SubmitVerificationRequestCommand,
  SubmitVerificationRequestResult
> {
  public constructor(
    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    @Inject(ASSET_TOKENS.COMMAND_HANDLERS.UPLOAD_ASSET)
    private readonly uploadAssetHandler: UploadAssetHandler,

    @Inject(IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_VERIFICATION)
    private readonly createVerificationHandler: CreateVerificationHandler,

    @Inject(IDENTITY_TOKENS.COMMAND_HANDLERS.CREATE_VERIFICATION_REQUEST)
    private readonly createVerificationRequestHandler: CreateVerificationRequestHandler,

    @Inject(IDENTITY_TOKENS.REPOSITORIES.VERIFICATION)
    private readonly verificationRepository: VerificationRepository,

    @Inject(TRAVELLER_PROFILE_TOKENS.QUERY_HANDLERS.GET_BY_MEMBER_PUBLIC_ID)
    private readonly getTravellerProfileByMemberPublicIdQueryHandler: GetTravellerProfileByMemberPublicIdQueryHandler,

    @Inject(TRAVELLER_PROFILE_TOKENS.COMMAND_HANDLERS.CHANGE_AVATAR)
    private readonly changeTravellerProfileAvatarHandler: ChangeTravellerProfileAvatarHandler,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: SubmitVerificationRequestCommand,
  ): Promise<SubmitVerificationRequestResult> {
    this.validateCommand(command);

    const assetMetadata = this.resolveAssetMetadata(
      command.type,
      command.mimeType,
    );

    const objectKey = AssetObjectKey.create(randomUUID());
    const mimeType = AssetMimeType.create(command.mimeType);
    const sizeBytes = AssetSizeBytes.create(command.sizeBytes);

    const originalFilename = this.createOriginalFilename(
      command.originalFilename,
    );

    const storageProvider = this.resolveStorageProvider();

    // -------------------------------------------------------------------------
    // 1. Upload one private Asset outside the database transaction.
    // -------------------------------------------------------------------------
    //
    // The Asset upload handler owns the Asset aggregate and storage operation.
    // The returned Asset public ID is reused by VerificationRequest and, for a
    // profile photo, TravellerProfile.avatarAssetPublicId.
    //
    // No second Asset and no second upload are created.
    // -------------------------------------------------------------------------

    const uploadedAsset = await this.uploadAssetHandler.execute(
      new UploadAssetCommand(
        command.identityPublicId,
        assetMetadata.type,
        assetMetadata.category,
        AssetVisibility.private(),
        storageProvider,
        assetMetadata.bucket,
        objectKey,
        originalFilename,
        mimeType,
        sizeBytes,
        command.content,
        command.correlationId,
        command.causationId,
      ),
    );

    if (
      uploadedAsset.publicId === undefined ||
      uploadedAsset.publicId === null
    ) {
      throw new VerificationInvariantException(
        'UploadAssetHandler completed without returning an Asset public ID.',
      );
    }

    const assetPublicId = new VerificationRequestAssetPublicId(
      uploadedAsset.publicId.value,
    );

    // -------------------------------------------------------------------------
    // 2. Execute database-backed operations atomically.
    // -------------------------------------------------------------------------
    //
    // The called application handlers and repositories participate in this
    // ambient UnitOfWork transaction.
    //
    // Neither CreateVerificationHandler nor
    // CreateVerificationRequestHandler creates an independent transaction.
    //
    // Each aggregate-mutating command handler publishes its own domain events
    // through EventPublisher. Those publications participate in this
    // transaction through the transactional outbox.
    //
    // This orchestrator does not publish events directly.
    // -------------------------------------------------------------------------

    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 2.1 Resolve Verification through its repository.
      // -----------------------------------------------------------------------

      let verification =
        await this.verificationRepository.findByIdentityPublicId(
          command.identityPublicId,
        );

      // -----------------------------------------------------------------------
      // 2.2 Create Verification when it does not yet exist.
      // -----------------------------------------------------------------------

      if (verification === null) {
        verification = await this.createVerification(command);
      }

      this.assertIdentityConsistency(
        verification,
        command.identityPublicId.value,
      );

      // -----------------------------------------------------------------------
      // 2.3 Create and submit the request through its command handler.
      // -----------------------------------------------------------------------

      await this.createVerificationRequestHandler.execute(
        new CreateVerificationRequestCommand(
          command.identityPublicId,
          command.type,
          assetPublicId,
          command.correlationId,
          command.causationId,
          command.submittedAt,
        ),
      );

      // -----------------------------------------------------------------------
      // 2.4 Link the same Asset as the Traveller Profile avatar when applicable.
      // -----------------------------------------------------------------------

      if (command.type.isProfilePhoto()) {
        await this.linkUploadedProfilePhotoAsAvatar(
          command,
          assetPublicId.value,
        );
      }

      // -----------------------------------------------------------------------
      // 2.5 Reload the complete aggregate inside the UnitOfWork.
      // -----------------------------------------------------------------------

      const completedVerification =
        await this.verificationRepository.findByIdentityPublicId(
          command.identityPublicId,
        );

      if (completedVerification === null) {
        throw new VerificationInvariantException(
          `Verification was not found after verification request submission for identity ${command.identityPublicId.value}.`,
        );
      }

      this.assertIdentityConsistency(
        completedVerification,
        command.identityPublicId.value,
      );

      return {
        verification: completedVerification,
        assetPublicId: assetPublicId.value,
      };
    });
  }

  // ===========================================================================
  // Link Uploaded Profile Photo
  // ===========================================================================

  /**
   * Links the uploaded profile-photo Asset to the authenticated member's
   * Traveller Profile using the existing application query and command
   * handlers.
   *
   * The same Asset public ID is already stored in VerificationRequest.
   * TravellerProfile is not accessed or mutated directly.
   */
  private async linkUploadedProfilePhotoAsAvatar(
    command: SubmitVerificationRequestCommand,
    assetPublicId: string,
  ): Promise<void> {
    const travellerProfile =
      await this.getTravellerProfileByMemberPublicIdQueryHandler.execute(
        new GetTravellerProfileByMemberPublicIdQuery(
          command.identityPublicId.value,
        ),
      );

    if (travellerProfile === null) {
      throw new VerificationInvariantException(
        `Traveller Profile was not found for identity ${command.identityPublicId.value} while linking the submitted profile photo.`,
      );
    }

    await this.changeTravellerProfileAvatarHandler.execute(
      new ChangeTravellerProfileAvatarCommand(
        travellerProfile.profile.publicId.value,
        assetPublicId,
        command.correlationId,
        command.identityPublicId.value,
        command.causationId,
      ),
    );
  }

  // ===========================================================================
  // Command Validation
  // ===========================================================================

  /**
   * Validates application-level requirements.
   *
   * Transport-specific validation remains in the HTTP layer. Domain
   * invariants remain in the domain model.
   */
  private validateCommand(command: SubmitVerificationRequestCommand): void {
    if (command === undefined || command === null) {
      throw new VerificationInvariantException(
        'Submit verification request command is required.',
      );
    }

    if (
      command.identityPublicId === undefined ||
      command.identityPublicId === null
    ) {
      throw new VerificationInvariantException(
        'Submit verification request identity public ID is required.',
      );
    }

    if (command.type === undefined || command.type === null) {
      throw new VerificationInvariantException(
        'Submit verification request type is required.',
      );
    }

    if (command.content === undefined || command.content === null) {
      throw new VerificationInvariantException(
        'Submit verification request asset content is required.',
      );
    }

    if (
      typeof command.mimeType !== 'string' ||
      command.mimeType.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Submit verification request MIME type is required.',
      );
    }

    if (!Number.isSafeInteger(command.sizeBytes) || command.sizeBytes <= 0) {
      throw new VerificationInvariantException(
        'Submit verification request sizeBytes must be a positive safe integer.',
      );
    }

    if (
      typeof command.correlationId !== 'string' ||
      command.correlationId.trim().length === 0
    ) {
      throw new VerificationInvariantException(
        'Submit verification request correlationId is required.',
      );
    }

    if (
      command.submittedAt !== undefined &&
      command.submittedAt !== null &&
      (!(command.submittedAt instanceof Date) ||
        Number.isNaN(command.submittedAt.getTime()))
    ) {
      throw new VerificationInvariantException(
        'Verification request submission timestamp must be a valid date.',
      );
    }

    if (
      command.originalFilename !== undefined &&
      command.originalFilename !== null &&
      typeof command.originalFilename !== 'string'
    ) {
      throw new VerificationInvariantException(
        'Verification request original filename must be a string.',
      );
    }
  }

  // ===========================================================================
  // Create Verification
  // ===========================================================================

  /**
   * Delegates Verification creation to its dedicated application handler.
   *
   * CreateVerificationHandler owns persistence and publication of the
   * VerificationCreatedEvent.
   */
  private async createVerification(
    command: SubmitVerificationRequestCommand,
  ): Promise<VerificationAggregate> {
    return this.createVerificationHandler.execute(
      new CreateVerificationCommand(
        command.identityPublicId,
        command.correlationId,
        command.causationId,
        command.submittedAt,
      ),
    );
  }

  // ===========================================================================
  // Identity Consistency
  // ===========================================================================

  private assertIdentityConsistency(
    verification: VerificationAggregate,
    expectedIdentityPublicId: string,
  ): void {
    if (verification.identityPublicId.value !== expectedIdentityPublicId) {
      throw new VerificationInvariantException(
        `Verification aggregate identity mismatch: expected "${expectedIdentityPublicId}" but received "${verification.identityPublicId.value}".`,
      );
    }
  }

  // ===========================================================================
  // Original Filename
  // ===========================================================================

  private createOriginalFilename(
    originalFilename: string | undefined,
  ): AssetOriginalFilename | undefined {
    const normalizedFilename = originalFilename?.trim();

    if (!normalizedFilename) {
      return undefined;
    }

    return AssetOriginalFilename.create(normalizedFilename);
  }

  // ===========================================================================
  // Asset Metadata
  // ===========================================================================

  private resolveAssetMetadata(
    requestType: VerificationRequestType,
    mimeType: string,
  ): {
    readonly type: AssetType;
    readonly category: AssetCategory;
    readonly bucket: AssetBucket;
  } {
    return {
      type: this.resolveAssetType(requestType, mimeType),
      category: this.resolveAssetCategory(requestType),
      bucket: AssetBucket.create(
        process.env.ASSET_STORAGE_BUCKET?.trim() || 'assets',
      ),
    };
  }

  // ===========================================================================
  // Asset Category
  // ===========================================================================

  private resolveAssetCategory(
    requestType: VerificationRequestType,
  ): AssetCategory {
    if (requestType.isProfilePhoto()) {
      return AssetCategory.profilePhoto();
    }

    if (requestType.isGovernmentId()) {
      return AssetCategory.governmentId();
    }

    if (requestType.isDriverLicense()) {
      return AssetCategory.driverLicense();
    }

    throw new VerificationInvariantException(
      `Unsupported verification request type "${requestType.value}".`,
    );
  }

  // ===========================================================================
  // Asset Type and Supported Evidence Formats
  // ===========================================================================

  /**
   * Resolves the physical AssetType from an explicit MIME allowlist.
   *
   * Supported image formats:
   *
   * - AVIF
   * - GIF
   * - JPEG
   * - PNG
   * - WebP
   *
   * Supported document formats:
   *
   * - PDF
   * - DOC
   * - DOCX
   * - XLS
   * - XLSX
   * - CSV
   * - TXT
   *
   * Evidence rules:
   *
   * - PROFILE_PHOTO accepts images only.
   * - GOVERNMENT_ID accepts images and supported documents.
   * - DRIVER_LICENSE accepts images and supported documents.
   *
   * Audio, video, JSON, archives, executable formats, and all other MIME types
   * are rejected.
   *
   * This allowlist validates declared MIME metadata. It does not independently
   * establish that the uploaded bytes match that MIME type. File signature
   * validation must also be enforced at the upload boundary.
   */
  private resolveAssetType(
    requestType: VerificationRequestType,
    mimeType: string,
  ): AssetType {
    const normalizedMimeType = mimeType.trim().toLowerCase();

    const supportedImageMimeTypes = new Set<string>([
      'image/avif',
      'image/gif',
      'image/jpeg',
      'image/png',
      'image/webp',
    ]);

    const supportedDocumentMimeTypes = new Set<string>([
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/csv',
      'text/plain',
    ]);

    if (supportedImageMimeTypes.has(normalizedMimeType)) {
      return AssetType.image();
    }

    if (supportedDocumentMimeTypes.has(normalizedMimeType)) {
      if (requestType.isProfilePhoto()) {
        throw new VerificationInvariantException(
          'Profile photo verification requires an image file. Documents are not accepted.',
        );
      }

      if (requestType.isGovernmentId() || requestType.isDriverLicense()) {
        return AssetType.document();
      }
    }

    throw new VerificationInvariantException(
      `MIME type "${normalizedMimeType}" is not supported for ${requestType.value} verification evidence.`,
    );
  }

  // ===========================================================================
  // Storage Provider
  // ===========================================================================

  private resolveStorageProvider(): AssetStorageProvider {
    const configuredProvider = (process.env.ASSET_STORAGE_PROVIDER ?? 'LOCAL')
      .trim()
      .toUpperCase();

    switch (configuredProvider) {
      case 'LOCAL':
        return AssetStorageProvider.local();

      case 'AWS_S3':
        return AssetStorageProvider.awsS3();

      case 'GOOGLE_CLOUD_STORAGE':
        return AssetStorageProvider.googleCloudStorage();

      case 'AZURE_BLOB':
        return AssetStorageProvider.azureBlob();

      case 'CLOUDINARY':
        return AssetStorageProvider.cloudinary();

      case 'OTHER':
        return AssetStorageProvider.other();

      default:
        throw new VerificationInvariantException(
          `Unsupported ASSET_STORAGE_PROVIDER "${configuredProvider}".`,
        );
    }
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default SubmitVerificationRequestHandler;
