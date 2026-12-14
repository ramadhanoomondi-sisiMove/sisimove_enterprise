// -----------------------------------------------------------------------------
// Platform Owner Prisma Mapper
// -----------------------------------------------------------------------------
//
// Maps the Platform Owner persistence record into the domain entity.
//
// Persistence responsibilities:
//
// - Translate Prisma PlatformOwner records into PlatformOwnerEntity.
// - Translate PlatformOwnerEntity into Prisma persistence structures.
// - Preserve internal database identity.
// - Preserve the prefixed public domain identity.
// - Preserve owner Identity public references.
// - Preserve appointment information.
// - Preserve optimistic concurrency version.
// - Preserve creation and update timestamps.
// - Enforce the designated singleton owner key.
//
// IMPORTANT:
//
// Platform Ownership has one designated primary owner.
//
// The singletonKey is a persistence-level invariant and is not exposed
// as a domain property.
//
// This mapper does NOT:
//
// - Query the database.
// - Resolve Identity records.
// - Validate whether an Identity is active.
// - Authorize ownership changes.
// - Perform ownership transfer or recovery.
// - Map ownership change requests.
// - Map ownership audit events.
//
// Those responsibilities belong to their respective domain and
// infrastructure components.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import type { PlatformOwner as PrismaPlatformOwner } from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Entities
// -----------------------------------------------------------------------------

import { PlatformOwnerEntity } from '../../../../domain/entities/platform-owner.entity';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  PlatformOwnerPublicId,
  PlatformOwnerIdentityPublicId,
  PlatformOwnerAppointedByPublicId,
} from '../../../../domain/value-objects';

// =============================================================================
// Persistence Constants
// =============================================================================

/**
 * The one permitted primary Platform Ownership record.
 *
 * This value must remain consistent with the Prisma schema default.
 */
export const PLATFORM_OWNER_SINGLETON_KEY = 'SISIMOVE_PRIMARY_OWNER';

// =============================================================================
// Mapper
// =============================================================================

export class PlatformOwnerPrismaMapper {
  // ===========================================================================
  // Prisma → Domain
  // ===========================================================================

  /**
   * Maps a persisted Prisma PlatformOwner record into PlatformOwnerEntity.
   *
   * Persistence ID:
   *
   *   record.id
   *       ↓
   *   UniqueEntityId
   *
   * Public ID:
   *
   *   record.publicId
   *       ↓
   *   PlatformOwnerPublicId
   *
   * Owner Identity reference:
   *
   *   record.ownerIdentityPublicId
   *       ↓
   *   PlatformOwnerIdentityPublicId
   *
   * Appointing Identity reference:
   *
   *   record.appointedByIdentityPublicId
   *       ↓
   *   PlatformOwnerAppointedByPublicId | undefined
   */
  public static toDomain(record: PrismaPlatformOwner): PlatformOwnerEntity {
    // -------------------------------------------------------------------------
    // Singleton Integrity
    // -------------------------------------------------------------------------

    if (record.singletonKey !== PLATFORM_OWNER_SINGLETON_KEY) {
      throw new Error(
        `Platform Owner "${record.publicId}" contains an invalid singleton key.`,
      );
    }

    // -------------------------------------------------------------------------
    // Public Identity
    // -------------------------------------------------------------------------

    const publicId = new PlatformOwnerPublicId(record.publicId);

    // -------------------------------------------------------------------------
    // Owner Identity Reference
    // -------------------------------------------------------------------------

    const ownerIdentityPublicId = new PlatformOwnerIdentityPublicId(
      record.ownerIdentityPublicId,
    );

    // -------------------------------------------------------------------------
    // Appointing Identity Reference
    // -------------------------------------------------------------------------

    const appointedByIdentityPublicId =
      record.appointedByIdentityPublicId === null
        ? undefined
        : new PlatformOwnerAppointedByPublicId(
            record.appointedByIdentityPublicId,
          );

    // -------------------------------------------------------------------------
    // Entity Rehydration
    // -------------------------------------------------------------------------

    return PlatformOwnerEntity.rehydrate(
      {
        // ---------------------------------------------------------------------
        // Ownership
        // ---------------------------------------------------------------------

        ownerIdentityPublicId,

        // ---------------------------------------------------------------------
        // Appointment
        // ---------------------------------------------------------------------

        appointedAt: record.appointedAt,

        appointedByIdentityPublicId,

        // ---------------------------------------------------------------------
        // Optimistic Concurrency
        // ---------------------------------------------------------------------

        version: record.version,

        // ---------------------------------------------------------------------
        // Audit
        // ---------------------------------------------------------------------

        createdAt: record.createdAt,

        updatedAt: record.updatedAt,
      },

      // -----------------------------------------------------------------------
      // Internal Persistence Identity
      // -----------------------------------------------------------------------

      new UniqueEntityId(record.id),

      // -----------------------------------------------------------------------
      // Public Domain Identity
      // -----------------------------------------------------------------------

      publicId,
    );
  }

  // ===========================================================================
  // Domain → Persistence
  // ===========================================================================

  /**
   * Maps PlatformOwnerEntity into its Prisma persistence shape.
   *
   * The internal database identity and public domain identity are
   * deliberately persisted separately.
   *
   * The singleton key is explicitly supplied rather than relying on
   * the Prisma schema default.
   */
  public static toPersistence(entity: PlatformOwnerEntity): {
    id: string;
    publicId: string;
    singletonKey: string;
    ownerIdentityPublicId: string;
    appointedAt: Date;
    appointedByIdentityPublicId: string | null;
    version: number;
    createdAt: Date;
    updatedAt: Date;
  } {
    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      id: entity.id.toString(),

      publicId: entity.publicId.value,

      // -----------------------------------------------------------------------
      // Singleton Ownership
      // -----------------------------------------------------------------------

      singletonKey: PLATFORM_OWNER_SINGLETON_KEY,

      // -----------------------------------------------------------------------
      // Owner Identity Reference
      // -----------------------------------------------------------------------

      ownerIdentityPublicId: entity.ownerIdentityPublicId.value,

      // -----------------------------------------------------------------------
      // Appointment
      // -----------------------------------------------------------------------

      appointedAt: entity.appointedAt,

      appointedByIdentityPublicId:
        entity.appointedByIdentityPublicId?.value ?? null,

      // -----------------------------------------------------------------------
      // Optimistic Concurrency
      // -----------------------------------------------------------------------

      version: entity.version,

      // -----------------------------------------------------------------------
      // Audit
      // -----------------------------------------------------------------------

      createdAt: entity.createdAt,

      updatedAt: entity.updatedAt,
    };
  }

  // ===========================================================================
  // Component Mapping
  // ===========================================================================

  /**
   * Maps an individual Prisma PlatformOwner record into its domain entity.
   *
   * PlatformOwner is the root entity of the Platform Ownership aggregate.
   *
   * Complete aggregate rehydration must be performed by
   * PlatformOwnershipPrismaMapper.
   */
  public static toDomainComponent(
    record: PrismaPlatformOwner,
  ): PlatformOwnerEntity {
    return this.toDomain(record);
  }
}
