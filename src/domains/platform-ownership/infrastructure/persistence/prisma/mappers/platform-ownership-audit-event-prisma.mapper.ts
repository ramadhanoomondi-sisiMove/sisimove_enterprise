// -----------------------------------------------------------------------------
// SisiMove — Platform Ownership Audit Event Prisma Mapper
// -----------------------------------------------------------------------------
//
// Responsibilities:
//
// - Map Prisma Platform Ownership Audit Event records into domain entities.
// - Map domain entities into Prisma persistence input.
// - Reconstruct domain value objects from persisted scalar values.
// - Preserve internal IDs and prefixed public IDs.
// - Normalize nullable Prisma fields into optional domain properties.
// - Defensively copy dates and metadata.
//
// Non-responsibilities:
//
// - Performing database queries or mutations.
// - Modifying existing audit events.
// - Enforcing ownership authorization.
// - Managing ownership change workflows.
// - Publishing domain events.
//
// Platform Ownership audit events are append-only records.
//
// -----------------------------------------------------------------------------

import type { PlatformOwnershipAuditEvent as PrismaPlatformOwnershipAuditEvent } from '@prisma/client';
import { Prisma } from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Domain
// -----------------------------------------------------------------------------

import { PlatformOwnershipAuditEventEntity } from '../../../../domain/entities/platform-ownership-audit-event.entity';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  PlatformOwnershipActorPublicId,
  PlatformOwnershipAuditEventPublicId,
  PlatformOwnershipAuditEventType,
  PlatformOwnershipChangeRequestPublicId,
  PlatformOwnerIdentityPublicId,
  PlatformOwnershipReason,
} from '../../../../domain/value-objects';

// =============================================================================
// Mapper
// =============================================================================

export class PlatformOwnershipAuditEventPrismaMapper {
  private constructor() {}

  // ===========================================================================
  // Prisma → Domain
  // ===========================================================================

  /**
   * Reconstructs an audit event domain entity from a Prisma record.
   *
   * Responsibilities:
   *
   * - Restore domain value objects.
   * - Restore internal and public identities.
   * - Normalize nullable persistence fields.
   * - Defensively copy mutable values.
   * - Delegate invariant validation to the domain entity.
   */
  public static toDomain(
    record: PrismaPlatformOwnershipAuditEvent,
  ): PlatformOwnershipAuditEventEntity {
    return PlatformOwnershipAuditEventEntity.rehydrate(
      {
        // ---------------------------------------------------------------------
        // Event Classification
        // ---------------------------------------------------------------------

        type: PlatformOwnershipAuditEventType.create(record.type),

        // ---------------------------------------------------------------------
        // Actor
        // ---------------------------------------------------------------------

        actorIdentityPublicId:
          record.actorIdentityPublicId !== null
            ? new PlatformOwnershipActorPublicId(record.actorIdentityPublicId)
            : undefined,

        // ---------------------------------------------------------------------
        // Ownership Snapshots
        // ---------------------------------------------------------------------

        previousOwnerIdentityPublicId:
          record.previousOwnerIdentityPublicId !== null
            ? new PlatformOwnerIdentityPublicId(
                record.previousOwnerIdentityPublicId,
              )
            : undefined,

        newOwnerIdentityPublicId:
          record.newOwnerIdentityPublicId !== null
            ? new PlatformOwnerIdentityPublicId(record.newOwnerIdentityPublicId)
            : undefined,

        // ---------------------------------------------------------------------
        // Change Request Reference
        // ---------------------------------------------------------------------

        changeRequestPublicId:
          record.changeRequestPublicId !== null
            ? new PlatformOwnershipChangeRequestPublicId(
                record.changeRequestPublicId,
              )
            : undefined,

        // ---------------------------------------------------------------------
        // Reason
        // ---------------------------------------------------------------------

        reason:
          record.reason !== null
            ? PlatformOwnershipReason.create(record.reason)
            : undefined,

        // ---------------------------------------------------------------------
        // Metadata
        // ---------------------------------------------------------------------

        metadata:
          record.metadata !== null
            ? this.toDomainMetadata(record.metadata)
            : undefined,

        // ---------------------------------------------------------------------
        // Timestamp
        // ---------------------------------------------------------------------

        createdAt: new Date(record.createdAt.getTime()),
      },

      new UniqueEntityId(record.id),

      new PlatformOwnershipAuditEventPublicId(record.publicId),
    );
  }

  // ===========================================================================
  // Domain → Prisma
  // ===========================================================================

  /**
   * Converts an audit event domain entity into Prisma create input.
   *
   * Internal and public identifiers are explicitly preserved.
   *
   * This mapper supports creation only. Existing audit events must not be
   * updated as part of normal ownership workflows.
   */
  public static toPersistence(
    entity: PlatformOwnershipAuditEventEntity,
  ): Prisma.PlatformOwnershipAuditEventUncheckedCreateInput {
    const metadata = entity.metadata;
    const createdAt = entity.createdAt;

    return {
      // ---------------------------------------------------------------------
      // Identity
      // ---------------------------------------------------------------------

      id: entity.id.value,

      publicId: entity.publicId.value,

      // ---------------------------------------------------------------------
      // Event Classification
      // ---------------------------------------------------------------------

      type: entity.type.value,

      // ---------------------------------------------------------------------
      // Actor
      // ---------------------------------------------------------------------

      actorIdentityPublicId: entity.actorIdentityPublicId?.value ?? null,

      // ---------------------------------------------------------------------
      // Ownership Snapshots
      // ---------------------------------------------------------------------

      previousOwnerIdentityPublicId:
        entity.previousOwnerIdentityPublicId?.value ?? null,

      newOwnerIdentityPublicId: entity.newOwnerIdentityPublicId?.value ?? null,

      // ---------------------------------------------------------------------
      // Change Request Reference
      // ---------------------------------------------------------------------

      changeRequestPublicId: entity.changeRequestPublicId?.value ?? null,

      // ---------------------------------------------------------------------
      // Reason
      // ---------------------------------------------------------------------

      reason: entity.reason?.value ?? null,

      // ---------------------------------------------------------------------
      // Metadata
      // ---------------------------------------------------------------------

      metadata:
        metadata !== undefined
          ? (this.toPrismaMetadata(metadata) as Prisma.InputJsonValue)
          : Prisma.DbNull,

      // ---------------------------------------------------------------------
      // Timestamp
      // ---------------------------------------------------------------------

      createdAt: new Date(createdAt.getTime()),
    };
  }

  // ===========================================================================
  // Metadata Conversion
  // ===========================================================================

  /**
   * Converts Prisma JSON data into a domain metadata record.
   *
   * Only JSON objects are accepted.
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
        'Invalid Platform Ownership Audit Event metadata: expected a JSON object.',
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
