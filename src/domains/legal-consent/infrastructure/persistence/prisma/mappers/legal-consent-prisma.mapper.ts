// -----------------------------------------------------------------------------
// SisiMove — Legal Consent Prisma Mapper
// -----------------------------------------------------------------------------
//
// Maps LegalConsentAcceptance persistence records into the Legal Consent
// domain entity and maps domain entities into Prisma persistence data.
//
// Responsibilities:
//
// - Rehydrate LegalConsentAcceptanceEntity from Prisma records.
// - Preserve internal persistence identity.
// - Preserve public acceptance identity.
// - Reconstruct domain value objects.
// - Map optional request metadata.
// - Map domain entities into Prisma create data.
//
// This mapper does NOT:
//
// - Query the database.
// - Create Prisma records.
// - Update Prisma records.
// - Delete Prisma records.
// - Resolve Identity records.
// - Manage transactions.
//
// Database operations belong to PrismaLegalConsentRepository.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import type {
  LegalConsentAcceptance as PrismaLegalConsentAcceptance,
  Prisma,
} from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Entity
// -----------------------------------------------------------------------------

import { LegalConsentAcceptanceEntity } from '../../../../domain/entities/legal-consent-acceptance.entity';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import { LegalConsentPublicId } from '../../../../domain/value-objects/legal-consent-public-id.vo';

import { LegalConsentIdentityId } from '../../../../domain/value-objects/legal-consent-identity-id.vo';

import { LegalConsentTermsVersion } from '../../../../domain/value-objects/legal-consent-terms-version.vo';

import { LegalConsentPrivacyPolicyVersion } from '../../../../domain/value-objects/legal-consent-privacy-policy-version.vo';

import { LegalConsentAcceptedAt } from '../../../../domain/value-objects/legal-consent-accepted-at.vo';

// =============================================================================
// Mapper
// =============================================================================

export class LegalConsentPrismaMapper {
  // ===========================================================================
  // Prisma Record → Domain
  // ===========================================================================

  /**
   * Rehydrates a Prisma LegalConsentAcceptance record into the domain entity.
   *
   * Identity mapping:
   *
   * record.id
   *     ↓
   * UniqueEntityId
   *
   * record.publicId
   *     ↓
   * LegalConsentPublicId
   */
  public static toDomain(
    record: PrismaLegalConsentAcceptance,
  ): LegalConsentAcceptanceEntity {
    return LegalConsentAcceptanceEntity.rehydrate(
      {
        // ---------------------------------------------------------------------
        // Identity Association
        // ---------------------------------------------------------------------

        identityId: LegalConsentIdentityId.create(record.identityId),

        // ---------------------------------------------------------------------
        // Accepted Documents
        // ---------------------------------------------------------------------

        termsVersion: LegalConsentTermsVersion.create(record.termsVersion),

        privacyPolicyVersion: LegalConsentPrivacyPolicyVersion.create(
          record.privacyPolicyVersion,
        ),

        // ---------------------------------------------------------------------
        // Acceptance Timestamp
        // ---------------------------------------------------------------------

        acceptedAt: LegalConsentAcceptedAt.create(record.acceptedAt),

        // ---------------------------------------------------------------------
        // Request Metadata
        // ---------------------------------------------------------------------

        ipAddress: record.ipAddress ?? undefined,

        userAgent: record.userAgent ?? undefined,

        // ---------------------------------------------------------------------
        // Lifecycle
        // ---------------------------------------------------------------------

        createdAt: record.createdAt,
      },

      // -----------------------------------------------------------------------
      // Internal Persistence Identity
      // -----------------------------------------------------------------------

      new UniqueEntityId(record.id),

      // -----------------------------------------------------------------------
      // Public Identity
      // -----------------------------------------------------------------------

      new LegalConsentPublicId(record.publicId),
    );
  }

  // ===========================================================================
  // Domain → Prisma Create Data
  // ===========================================================================

  /**
   * Maps a LegalConsentAcceptanceEntity into Prisma create data.
   *
   * Both internal and public identities are preserved.
   *
   * The identityId field is the internal Identity.id foreign key.
   */
  public static toPersistence(
    entity: LegalConsentAcceptanceEntity,
  ): Prisma.LegalConsentAcceptanceUncheckedCreateInput {
    return {
      // -----------------------------------------------------------------------
      // Identity
      // -----------------------------------------------------------------------

      id: entity.id.value,

      publicId: entity.publicId.value,

      identityId: entity.identityId.value,

      // -----------------------------------------------------------------------
      // Accepted Documents
      // -----------------------------------------------------------------------

      termsVersion: entity.termsVersion.value,

      privacyPolicyVersion: entity.privacyPolicyVersion.value,

      // -----------------------------------------------------------------------
      // Acceptance Timestamp
      // -----------------------------------------------------------------------

      acceptedAt: entity.acceptedAt.value,

      // -----------------------------------------------------------------------
      // Request Metadata
      // -----------------------------------------------------------------------

      ipAddress: entity.ipAddress ?? null,

      userAgent: entity.userAgent ?? null,

      // -----------------------------------------------------------------------
      // Lifecycle
      // -----------------------------------------------------------------------

      createdAt: entity.createdAt,
    };
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default LegalConsentPrismaMapper;
