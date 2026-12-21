// -----------------------------------------------------------------------------
// Identity — Verification Prisma Mapper
// -----------------------------------------------------------------------------
//
// Maps the complete Verification aggregate:
//
// VerificationAggregate
// └── VerificationEntity
//     └── VerificationRequestEntity[]
//
// Persistence:
//
// Verification
// └── VerificationRequest[]
//
// VerificationRequestEntity is an owned child entity and is rehydrated as
// part of its owning Verification aggregate.
//
// -----------------------------------------------------------------------------
//
// Persistence identity vs domain identity:
//
// Prisma uses internal persistence identifiers:
//
// - Verification.id
// - Verification.identityId
// - Verification.reviewedById
// - VerificationRequest.id
// - VerificationRequest.verificationId
// - VerificationRequest.assetId
// - VerificationRequest.reviewedById
//
// The domain uses public identifiers:
//
// - VerificationPublicId
// - IdentityPublicId
// - VerificationRequestPublicId
// - VerificationRequestAssetPublicId
//
// The mapper preserves this separation.
//
// -----------------------------------------------------------------------------
//
// IMPORTANT:
//
// VerificationRequestEntity is NOT an aggregate root.
//
// Complete Verification rehydration MUST include the complete request
// collection and all required relations.
//
// -----------------------------------------------------------------------------
//
// The mapper does NOT:
//
// - access Prisma services;
// - resolve foreign keys;
// - load missing relations;
// - mutate aggregates;
// - emit domain events;
// - persist data;
// - perform external verification operations;
// - access Asset infrastructure.
//
// Foreign-key resolution belongs to the repository/infrastructure boundary.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import type {
  Verification as PrismaVerification,
  VerificationRequest as PrismaVerificationRequest,
  Identity as PrismaIdentity,
  Asset as PrismaAsset,
  VerificationStatus as PrismaVerificationStatus,
  VerificationLevel as PrismaVerificationLevel,
  VerificationRequestType as PrismaVerificationRequestType,
  VerificationRequestStatus as PrismaVerificationRequestStatus,
} from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import { UniqueEntityId } from '../../../../../../foundation/kernel/domain/unique-entity-id';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import { VerificationAggregate } from '../../../../domain/aggregates/verification.aggregate';

// -----------------------------------------------------------------------------
// Entities
// -----------------------------------------------------------------------------

import { VerificationEntity } from '../../../../domain/entities/verification.entity';

import { VerificationRequestEntity } from '../../../../domain/entities/verification-request.entity';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import {
  VerificationPublicId,
  VerificationStatus,
  VerificationLevel,
  VerificationRequestPublicId,
  VerificationRequestType,
  VerificationRequestStatus,
  VerificationRequestAssetPublicId,
  IdentityPublicId,
} from '../../../../domain/value-objects';

// -----------------------------------------------------------------------------
// Domain Value Types
// -----------------------------------------------------------------------------

import type { VerificationStatusValue } from '../../../../domain/value-objects/verification-status.vo';

import type { VerificationLevelValue } from '../../../../domain/value-objects/verification-level.vo';

import type { VerificationRequestTypeValue } from '../../../../domain/value-objects/verification-request-type.vo';

import type { VerificationRequestStatusValue } from '../../../../domain/value-objects/verification-request-status.vo';

// =============================================================================
// Prisma Relation Types
// =============================================================================

/**
 * Identity relation required to reconstruct an owning Identity reference.
 */
export type VerificationIdentityReference = Pick<
  PrismaIdentity,
  'id' | 'publicId'
>;

/**
 * Identity relation required to reconstruct a reviewer public reference.
 */
export type VerificationReviewerReference = Pick<
  PrismaIdentity,
  'id' | 'publicId'
>;

/**
 * Asset relation required to reconstruct a Verification Request asset
 * public reference.
 */
export type VerificationAssetReference = Pick<PrismaAsset, 'id' | 'publicId'>;

/**
 * Prisma Verification Request with the relations required by the domain.
 *
 * Required:
 * - verification;
 * - asset.
 *
 * Optional:
 * - reviewedBy.
 *
 * When reviewedById is non-null, the reviewer relation must be loaded.
 */
export type VerificationRequestWithRelations = PrismaVerificationRequest & {
  verification: Pick<PrismaVerification, 'id' | 'publicId'> | null;

  asset: VerificationAssetReference | null;

  reviewedBy?: VerificationReviewerReference | null;
};

/**
 * Prisma Verification with all aggregate-owned requests and relations
 * required to reconstruct public domain references.
 *
 * Required:
 * - identity;
 * - requests.
 *
 * Optional:
 * - reviewedBy.
 *
 * When reviewedById is non-null, the reviewer relation must be loaded.
 */
export type VerificationWithRelations = PrismaVerification & {
  identity: VerificationIdentityReference | null;

  reviewedBy?: VerificationReviewerReference | null;

  requests?: VerificationRequestWithRelations[] | undefined;
};

// =============================================================================
// Persistence Types
// =============================================================================

export interface VerificationPersistence {
  verification: ReturnType<
    typeof VerificationPrismaMapper.verificationToPersistence
  >;

  requests: ReturnType<typeof VerificationPrismaMapper.requestToPersistence>[];
}

// =============================================================================
// Prisma → Domain Enum Conversion
// =============================================================================

function toVerificationStatus(
  value: PrismaVerificationStatus,
): VerificationStatusValue {
  switch (value) {
    case 'PENDING':
      return 'PENDING';

    case 'VERIFIED':
      return 'VERIFIED';

    case 'REJECTED':
      return 'REJECTED';

    case 'EXPIRED':
      return 'EXPIRED';

    case 'REVOKED':
      return 'REVOKED';

    default:
      throw new Error(
        `Invalid persisted Verification status "${String(value)}".`,
      );
  }
}

function toVerificationLevel(
  value: PrismaVerificationLevel,
): VerificationLevelValue {
  switch (value) {
    case 'NONE':
      return 'NONE';

    case 'MEMBER':
      return 'MEMBER';

    case 'DRIVER':
      return 'DRIVER';

    default:
      throw new Error(
        `Invalid persisted Verification level "${String(value)}".`,
      );
  }
}

function toVerificationRequestType(
  value: PrismaVerificationRequestType,
): VerificationRequestTypeValue {
  switch (value) {
    case 'PROFILE_PHOTO':
      return 'PROFILE_PHOTO';

    case 'GOVERNMENT_ID':
      return 'GOVERNMENT_ID';

    case 'DRIVER_LICENSE':
      return 'DRIVER_LICENSE';

    default:
      throw new Error(
        `Invalid persisted Verification Request type "${String(value)}".`,
      );
  }
}

function toVerificationRequestStatus(
  value: PrismaVerificationRequestStatus,
): VerificationRequestStatusValue {
  switch (value) {
    case 'PENDING':
      return 'PENDING';

    case 'APPROVED':
      return 'APPROVED';

    case 'REJECTED':
      return 'REJECTED';

    case 'CANCELLED':
      return 'CANCELLED';

    default:
      throw new Error(
        `Invalid persisted Verification Request status "${String(value)}".`,
      );
  }
}

// =============================================================================
// Metadata Conversion
// =============================================================================

/**
 * Converts persisted JSON metadata into the domain metadata shape.
 *
 * VerificationRequest metadata is represented by a JSON object in the domain.
 *
 * Invalid persisted metadata is rejected instead of silently discarded.
 */
function toDomainMetadata(
  value: unknown,
  requestPublicId: string,
): Record<string, unknown> | undefined {
  if (value === null || value === undefined) {
    return undefined;
  }

  if (typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(
      `Verification request "${requestPublicId}" contains invalid metadata. Expected a JSON object.`,
    );
  }

  const prototype = Object.getPrototypeOf(value);

  if (prototype !== Object.prototype && prototype !== null) {
    throw new Error(
      `Verification request "${requestPublicId}" contains unsupported metadata.`,
    );
  }

  return {
    ...(value as Record<string, unknown>),
  };
}

/**
 * Converts domain metadata into a persistence-compatible JSON object.
 */
function toPersistenceMetadata(
  metadata: Record<string, unknown> | undefined,
): Record<string, unknown> | null {
  if (metadata === undefined) {
    return null;
  }

  return {
    ...metadata,
  };
}

// =============================================================================
// Relation Guards
// =============================================================================

/**
 * Resolves the aggregate reviewer public identity.
 *
 * A missing relation is acceptable only when the corresponding foreign key
 * is null.
 */
function toAggregateReviewerPublicId(
  record: VerificationWithRelations,
): IdentityPublicId | undefined {
  if (record.reviewedById === null) {
    return undefined;
  }

  if (record.reviewedBy === null || record.reviewedBy === undefined) {
    throw new Error(
      `Verification "${record.publicId}" has a reviewer foreign key but its reviewer relation was not loaded.`,
    );
  }

  return new IdentityPublicId(record.reviewedBy.publicId);
}

/**
 * Resolves the request reviewer public identity.
 *
 * A missing relation is acceptable only when the corresponding foreign key
 * is null.
 */
function toRequestReviewerPublicId(
  record: VerificationRequestWithRelations,
): IdentityPublicId | undefined {
  if (record.reviewedById === null) {
    return undefined;
  }

  if (record.reviewedBy === null || record.reviewedBy === undefined) {
    throw new Error(
      `Verification request "${record.publicId}" has a reviewer foreign key but its reviewer relation was not loaded.`,
    );
  }

  return new IdentityPublicId(record.reviewedBy.publicId);
}

// =============================================================================
// Mapper
// =============================================================================

export class VerificationPrismaMapper {
  // ===========================================================================
  // Aggregate → Domain
  // ===========================================================================

  /**
   * Rehydrates the complete Verification aggregate.
   *
   * Required repository includes:
   *
   * - identity;
   * - reviewedBy;
   * - requests;
   * - requests.verification;
   * - requests.asset;
   * - requests.reviewedBy.
   *
   * Reviewer relations may resolve to null when their foreign keys are null.
   *
   * No domain events are emitted during rehydration.
   */
  public static toDomain(
    record: VerificationWithRelations,
  ): VerificationAggregate {
    if (record.identity === null || record.identity === undefined) {
      throw new Error(
        `Verification "${record.publicId}" cannot be rehydrated without its owning Identity relation.`,
      );
    }

    if (record.requests === undefined) {
      throw new Error(
        `Verification "${record.publicId}" cannot be rehydrated without its VerificationRequest collection.`,
      );
    }

    const verificationPublicId = new VerificationPublicId(record.publicId);

    const identityPublicId = new IdentityPublicId(record.identity.publicId);

    const reviewedByPublicId = toAggregateReviewerPublicId(record);

    const requests = record.requests.map((request) =>
      this.requestToDomain(request),
    );

    const verification = VerificationEntity.rehydrate(
      {
        publicId: verificationPublicId,

        identityPublicId,

        status: VerificationStatus.create(toVerificationStatus(record.status)),

        level: VerificationLevel.create(toVerificationLevel(record.level)),

        profilePhotoVerified: record.profilePhotoVerified,

        governmentIdVerified: record.governmentIdVerified,

        driverLicenseVerified: record.driverLicenseVerified,

        ...(record.verifiedAt !== null
          ? { verifiedAt: record.verifiedAt }
          : {}),

        ...(record.expiresAt !== null ? { expiresAt: record.expiresAt } : {}),

        ...(record.memberVerifiedAt !== null
          ? { memberVerifiedAt: record.memberVerifiedAt }
          : {}),

        ...(record.driverVerifiedAt !== null
          ? { driverVerifiedAt: record.driverVerifiedAt }
          : {}),

        ...(record.profilePhotoVerifiedAt !== null
          ? { profilePhotoVerifiedAt: record.profilePhotoVerifiedAt }
          : {}),

        ...(record.governmentIdVerifiedAt !== null
          ? { governmentIdVerifiedAt: record.governmentIdVerifiedAt }
          : {}),

        ...(record.driverLicenseVerifiedAt !== null
          ? { driverLicenseVerifiedAt: record.driverLicenseVerifiedAt }
          : {}),

        ...(reviewedByPublicId !== undefined ? { reviewedByPublicId } : {}),

        ...(record.rejectionReason !== null
          ? { rejectionReason: record.rejectionReason }
          : {}),

        ...(record.lastReviewedAt !== null
          ? { lastReviewedAt: record.lastReviewedAt }
          : {}),

        requests,

        createdAt: record.createdAt,

        updatedAt: record.updatedAt,
      },
      new UniqueEntityId(record.id),
      verificationPublicId,
    );

    return VerificationAggregate.rehydrate(verification);
  }

  // ===========================================================================
  // Verification → Domain Entity
  // ===========================================================================

  /**
   * Maps a bare Prisma Verification record into VerificationEntity.
   *
   * This method does not reconstruct VerificationRequestEntity children.
   *
   * Complete aggregate rehydration must use toDomain().
   *
   * This method is intended for infrastructure-specific component mapping
   * where the owning Identity public reference has already been resolved.
   */
  public static verificationToDomain(
    record: PrismaVerification,
    identityPublicId: IdentityPublicId,
  ): VerificationEntity {
    if (identityPublicId === undefined) {
      throw new Error(
        `Verification "${record.publicId}" requires its owning Identity public identifier.`,
      );
    }

    const publicId = new VerificationPublicId(record.publicId);

    return VerificationEntity.rehydrate(
      {
        publicId,

        identityPublicId,

        status: VerificationStatus.create(toVerificationStatus(record.status)),

        level: VerificationLevel.create(toVerificationLevel(record.level)),

        profilePhotoVerified: record.profilePhotoVerified,

        governmentIdVerified: record.governmentIdVerified,

        driverLicenseVerified: record.driverLicenseVerified,

        ...(record.verifiedAt !== null
          ? { verifiedAt: record.verifiedAt }
          : {}),

        ...(record.expiresAt !== null ? { expiresAt: record.expiresAt } : {}),

        ...(record.memberVerifiedAt !== null
          ? { memberVerifiedAt: record.memberVerifiedAt }
          : {}),

        ...(record.driverVerifiedAt !== null
          ? { driverVerifiedAt: record.driverVerifiedAt }
          : {}),

        ...(record.profilePhotoVerifiedAt !== null
          ? { profilePhotoVerifiedAt: record.profilePhotoVerifiedAt }
          : {}),

        ...(record.governmentIdVerifiedAt !== null
          ? { governmentIdVerifiedAt: record.governmentIdVerifiedAt }
          : {}),

        ...(record.driverLicenseVerifiedAt !== null
          ? { driverLicenseVerifiedAt: record.driverLicenseVerifiedAt }
          : {}),

        requests: [],

        createdAt: record.createdAt,

        updatedAt: record.updatedAt,
      },
      new UniqueEntityId(record.id),
      publicId,
    );
  }

  // ===========================================================================
  // VerificationRequest → Domain Entity
  // ===========================================================================

  /**
   * Rehydrates an owned VerificationRequestEntity.
   *
   * Required relations:
   *
   * - verification;
   * - asset.
   *
   * Optional relation:
   *
   * - reviewedBy.
   *
   * The mapper converts persistence relationships into the public references
   * expected by the domain entity.
   */
  public static requestToDomain(
    record: VerificationRequestWithRelations,
  ): VerificationRequestEntity {
    if (record.verification === null || record.verification === undefined) {
      throw new Error(
        `Verification request "${record.publicId}" cannot be rehydrated without its parent Verification relation.`,
      );
    }

    if (record.asset === null || record.asset === undefined) {
      throw new Error(
        `Verification request "${record.publicId}" cannot be rehydrated without its Asset relation.`,
      );
    }

    const publicId = new VerificationRequestPublicId(record.publicId);

    const verificationPublicId = new VerificationPublicId(
      record.verification.publicId,
    );

    const assetPublicId = new VerificationRequestAssetPublicId(
      record.asset.publicId,
    );

    const reviewedByPublicId = toRequestReviewerPublicId(record);

    const metadata = toDomainMetadata(record.metadata, record.publicId);

    return VerificationRequestEntity.rehydrate(
      {
        publicId,

        verificationPublicId,

        type: VerificationRequestType.create(
          toVerificationRequestType(record.type),
        ),

        status: VerificationRequestStatus.create(
          toVerificationRequestStatus(record.status),
        ),

        assetPublicId,

        submittedAt: record.submittedAt,

        ...(record.reviewedAt !== null
          ? { reviewedAt: record.reviewedAt }
          : {}),

        ...(reviewedByPublicId !== undefined ? { reviewedByPublicId } : {}),

        ...(record.rejectionReason !== null
          ? { rejectionReason: record.rejectionReason }
          : {}),

        ...(metadata !== undefined ? { metadata } : {}),

        createdAt: record.createdAt,

        updatedAt: record.updatedAt,
      },
      new UniqueEntityId(record.id),
      publicId,
    );
  }

  // ===========================================================================
  // Verification → Persistence
  // ===========================================================================

  /**
   * Maps VerificationEntity into a persistence-neutral representation.
   *
   * The repository remains responsible for resolving:
   *
   * - identityPublicId -> identityId;
   * - reviewedByPublicId -> reviewedById.
   *
   * The mapper does not resolve Prisma foreign keys.
   */
  public static verificationToPersistence(entity: VerificationEntity): {
    id: string;
    publicId: string;
    identityPublicId: string;
    status: PrismaVerificationStatus;
    level: PrismaVerificationLevel;
    profilePhotoVerified: boolean;
    governmentIdVerified: boolean;
    driverLicenseVerified: boolean;
    verifiedAt: Date | null;
    expiresAt: Date | null;
    memberVerifiedAt: Date | null;
    driverVerifiedAt: Date | null;
    profilePhotoVerifiedAt: Date | null;
    governmentIdVerifiedAt: Date | null;
    driverLicenseVerifiedAt: Date | null;
    reviewedByPublicId: string | null;
    rejectionReason: string | null;
    lastReviewedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
  } {
    return {
      id: entity.id.toString(),

      publicId: entity.publicId.value,

      identityPublicId: entity.identityPublicId.value,

      status: entity.status.value,

      level: entity.level.value,

      profilePhotoVerified: entity.profilePhotoVerified,

      governmentIdVerified: entity.governmentIdVerified,

      driverLicenseVerified: entity.driverLicenseVerified,

      verifiedAt: entity.verifiedAt ?? null,

      expiresAt: entity.expiresAt ?? null,

      memberVerifiedAt: entity.memberVerifiedAt ?? null,

      driverVerifiedAt: entity.driverVerifiedAt ?? null,

      profilePhotoVerifiedAt: entity.profilePhotoVerifiedAt ?? null,

      governmentIdVerifiedAt: entity.governmentIdVerifiedAt ?? null,

      driverLicenseVerifiedAt: entity.driverLicenseVerifiedAt ?? null,

      reviewedByPublicId: entity.reviewedByPublicId?.value ?? null,

      rejectionReason: entity.rejectionReason ?? null,

      lastReviewedAt: entity.lastReviewedAt ?? null,

      createdAt: entity.createdAt,

      updatedAt: entity.updatedAt,
    };
  }

  // ===========================================================================
  // VerificationRequest → Persistence
  // ===========================================================================

  /**
   * Maps VerificationRequestEntity into a persistence-neutral representation.
   *
   * The repository remains responsible for resolving:
   *
   * - verificationPublicId -> verificationId;
   * - assetPublicId -> assetId;
   * - reviewedByPublicId -> reviewedById.
   *
   * The mapper does not resolve Prisma foreign keys.
   */
  public static requestToPersistence(entity: VerificationRequestEntity): {
    id: string;
    publicId: string;
    verificationPublicId: string;
    type: PrismaVerificationRequestType;
    status: PrismaVerificationRequestStatus;
    assetPublicId: string;
    submittedAt: Date;
    reviewedAt: Date | null;
    reviewedByPublicId: string | null;
    rejectionReason: string | null;
    metadata: Record<string, unknown> | null;
    createdAt: Date;
    updatedAt: Date;
  } {
    return {
      id: entity.id.toString(),

      publicId: entity.publicId.value,

      verificationPublicId: entity.verificationPublicId.value,

      type: entity.type.value,

      status: entity.status.value,

      assetPublicId: entity.assetPublicId.value,

      submittedAt: entity.submittedAt(),

      reviewedAt: entity.reviewedAt ?? null,

      reviewedByPublicId: entity.reviewedByPublicId?.value ?? null,

      rejectionReason: entity.rejectionReason ?? null,

      metadata: toPersistenceMetadata(entity.metadata),

      createdAt: entity.createdAt,

      updatedAt: entity.updatedAt,
    };
  }

  // ===========================================================================
  // Aggregate → Persistence
  // ===========================================================================

  /**
   * Converts the complete Verification aggregate into persistence-neutral
   * structures.
   *
   * This operation maps the aggregate and all its owned requests.
   *
   * Repository responsibilities still include translating:
   *
   * - identityPublicId -> identityId;
   * - reviewedByPublicId -> reviewedById;
   * - request.verificationPublicId -> verificationId;
   * - request.assetPublicId -> assetId;
   * - request.reviewedByPublicId -> reviewedById.
   */
  public static toPersistence(
    aggregate: VerificationAggregate,
  ): VerificationPersistence {
    return {
      verification: this.verificationToPersistence(aggregate.verification),

      requests: aggregate.requests.map((request) =>
        this.requestToPersistence(request),
      ),
    };
  }

  // ===========================================================================
  // Component Mapping
  // ===========================================================================

  /**
   * Maps a Prisma Verification record into VerificationEntity when the owning
   * Identity public identifier is already available.
   */
  public static toVerificationDomain(
    record: PrismaVerification,
    identityPublicId: IdentityPublicId,
  ): VerificationEntity {
    return this.verificationToDomain(record, identityPublicId);
  }

  /**
   * Maps a relation-expanded Prisma VerificationRequest record into
   * VerificationRequestEntity.
   */
  public static toVerificationRequestDomain(
    record: VerificationRequestWithRelations,
  ): VerificationRequestEntity {
    return this.requestToDomain(record);
  }

  // ===========================================================================
  // Prisma Record Guards
  // ===========================================================================

  /**
   * Identifies a bare Prisma Verification record.
   */
  private static isVerificationRecord(
    record: PrismaVerification | VerificationRequestWithRelations,
  ): record is PrismaVerification {
    return (
      'identityId' in record &&
      'status' in record &&
      'level' in record &&
      'profilePhotoVerified' in record &&
      'governmentIdVerified' in record &&
      'driverLicenseVerified' in record
    );
  }

  /**
   * Identifies a relation-expanded Prisma VerificationRequest record.
   *
   * Bare VerificationRequest records are rejected because the domain requires
   * public identities for the parent Verification and Asset.
   */
  private static isVerificationRequestRecord(
    record: PrismaVerification | VerificationRequestWithRelations,
  ): record is VerificationRequestWithRelations {
    return (
      'verificationId' in record &&
      'assetId' in record &&
      'type' in record &&
      'status' in record &&
      'verification' in record &&
      'asset' in record
    );
  }

  // ===========================================================================
  // Generic Component Mapping
  // ===========================================================================

  /**
   * Maps a supported Prisma component into its corresponding domain entity.
   *
   * Verification records require an Identity public reference supplied by the
   * caller because a bare Prisma Verification record contains only its
   * internal identityId foreign key.
   *
   * VerificationRequest requires relation-expanded data.
   */
  public static toDomainComponent(
    record: PrismaVerification | VerificationRequestWithRelations,
    identityPublicId?: IdentityPublicId,
  ): VerificationEntity | VerificationRequestEntity {
    if (this.isVerificationRequestRecord(record)) {
      return this.requestToDomain(record);
    }

    if (this.isVerificationRecord(record)) {
      if (identityPublicId === undefined) {
        throw new Error(
          `Verification "${record.publicId}" requires an owning Identity public identifier for component mapping.`,
        );
      }

      return this.verificationToDomain(record, identityPublicId);
    }

    throw new Error(
      'Unsupported Verification Prisma record supplied to mapper.',
    );
  }
}

// -----------------------------------------------------------------------------
// End of Verification Prisma Mapper
// -----------------------------------------------------------------------------
