// -----------------------------------------------------------------------------
// SisiMove — Platform Ownership Change Request Prisma Mapper
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Map Prisma Platform Ownership Change Request records into domain entities.
// - Map domain entities into Prisma persistence input.
// - Reconstruct domain value objects from persisted scalar values.
// - Preserve internal IDs and prefixed public IDs.
// - Normalize nullable Prisma fields into optional domain properties.
// - Defensively copy dates and metadata.
//
// Non-responsibilities:
//
// - Performing database queries or mutations.
// - Enforcing ownership authorization.
// - Managing ownership change workflows.
// - Publishing domain events.
//
// -----------------------------------------------------------------------------

import type { PlatformOwnershipChangeRequest as PrismaPlatformOwnershipChangeRequest } from '@prisma/client';
import { Prisma } from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Domain
// -----------------------------------------------------------------------------

import { PlatformOwnershipChangeRequestEntity } from '../../../../domain/entities/platform-ownership-change-request.entity';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  PlatformOwnerIdentityPublicId,
  PlatformOwnershipActorPublicId,
  PlatformOwnershipChangeRequestPublicId,
  PlatformOwnershipChangeRequestStatus,
  PlatformOwnershipReason,
} from '../../../../domain/value-objects';

// =============================================================================
// Mapper
// =============================================================================

export class PlatformOwnershipChangeRequestPrismaMapper {
  private constructor() {}

  // ===========================================================================
  // Prisma → Domain
  // ===========================================================================

  /**
   * Reconstructs a domain entity from a Prisma persistence record.
   */
  public static toDomain(
    record: PrismaPlatformOwnershipChangeRequest,
  ): PlatformOwnershipChangeRequestEntity {
    return PlatformOwnershipChangeRequestEntity.rehydrate(
      {
        currentOwnerIdentityPublicId: new PlatformOwnerIdentityPublicId(
          record.currentOwnerIdentityPublicId,
        ),

        proposedOwnerIdentityPublicId: new PlatformOwnerIdentityPublicId(
          record.proposedOwnerIdentityPublicId,
        ),

        requestedByIdentityPublicId: new PlatformOwnershipActorPublicId(
          record.requestedByIdentityPublicId,
        ),

        reason: PlatformOwnershipReason.create(record.reason),

        status: PlatformOwnershipChangeRequestStatus.create(record.status),

        reviewedByIdentityPublicId:
          record.reviewedByIdentityPublicId !== null
            ? new PlatformOwnershipActorPublicId(
                record.reviewedByIdentityPublicId,
              )
            : undefined,

        reviewedAt:
          record.reviewedAt !== null
            ? new Date(record.reviewedAt.getTime())
            : undefined,

        rejectionReason: record.rejectionReason ?? undefined,

        expiresAt:
          record.expiresAt !== null
            ? new Date(record.expiresAt.getTime())
            : undefined,

        completedAt:
          record.completedAt !== null
            ? new Date(record.completedAt.getTime())
            : undefined,

        metadata:
          record.metadata !== null
            ? this.toDomainMetadata(record.metadata)
            : undefined,

        createdAt: new Date(record.createdAt.getTime()),

        updatedAt: new Date(record.updatedAt.getTime()),
      },

      new UniqueEntityId(record.id),

      new PlatformOwnershipChangeRequestPublicId(record.publicId),
    );
  }

  // ===========================================================================
  // Domain → Prisma
  // ===========================================================================

  /**
   * Converts a domain entity into Prisma create input.
   *
   * Preserves internal and public identifiers.
   * Uses Prisma.DbNull for absent nullable JSON metadata.
   */
  public static toPersistence(
    entity: PlatformOwnershipChangeRequestEntity,
  ): Prisma.PlatformOwnershipChangeRequestUncheckedCreateInput {
    const reviewedAt = entity.reviewedAt;
    const expiresAt = entity.expiresAt;
    const completedAt = entity.completedAt;
    const metadata = entity.metadata;

    return {
      // ---------------------------------------------------------------------
      // Identity
      // ---------------------------------------------------------------------

      id: entity.id.value,

      publicId: entity.publicId.value,

      // ---------------------------------------------------------------------
      // Ownership Snapshots
      // ---------------------------------------------------------------------

      currentOwnerIdentityPublicId: entity.currentOwnerIdentityPublicId.value,

      proposedOwnerIdentityPublicId: entity.proposedOwnerIdentityPublicId.value,

      // ---------------------------------------------------------------------
      // Request Information
      // ---------------------------------------------------------------------

      requestedByIdentityPublicId: entity.requestedByIdentityPublicId.value,

      reason: entity.reason.value,

      // ---------------------------------------------------------------------
      // Lifecycle Status
      // ---------------------------------------------------------------------

      status: entity.status.value,

      // ---------------------------------------------------------------------
      // Review Information
      // ---------------------------------------------------------------------

      reviewedByIdentityPublicId:
        entity.reviewedByIdentityPublicId?.value ?? null,

      reviewedAt:
        reviewedAt !== undefined ? new Date(reviewedAt.getTime()) : null,

      rejectionReason: entity.rejectionReason ?? null,

      // ---------------------------------------------------------------------
      // Expiration and Completion
      // ---------------------------------------------------------------------

      expiresAt: expiresAt !== undefined ? new Date(expiresAt.getTime()) : null,

      completedAt:
        completedAt !== undefined ? new Date(completedAt.getTime()) : null,

      // ---------------------------------------------------------------------
      // Metadata
      // ---------------------------------------------------------------------

      metadata:
        metadata !== undefined
          ? (this.toPrismaMetadata(metadata) as Prisma.InputJsonValue)
          : Prisma.DbNull,

      // ---------------------------------------------------------------------
      // Timestamps
      // ---------------------------------------------------------------------

      createdAt: new Date(entity.createdAt.getTime()),

      updatedAt: new Date(entity.updatedAt.getTime()),
    };
  }

  // ===========================================================================
  // Metadata Conversion
  // ===========================================================================

  /**
   * Converts Prisma JSON data into a domain metadata record.
   */
  private static toDomainMetadata(
    metadata: Prisma.JsonValue,
  ): Record<string, unknown> {
    if (
      metadata === null ||
      typeof metadata !== 'object' ||
      Array.isArray(metadata)
    ) {
      throw new Error(
        'Invalid Platform Ownership Change Request metadata: expected a JSON object.',
      );
    }

    return { ...metadata };
  }

  /**
   * Converts domain metadata into a JSON-compatible object.
   */
  private static toPrismaMetadata(
    metadata: Record<string, unknown>,
  ): Record<string, unknown> {
    return { ...metadata };
  }
}
