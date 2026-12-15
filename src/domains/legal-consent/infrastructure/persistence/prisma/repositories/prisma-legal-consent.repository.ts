// -----------------------------------------------------------------------------
// SisiMove — Prisma Legal Consent Repository
// -----------------------------------------------------------------------------
//
// Prisma infrastructure implementation of LegalConsentRepository.
//
// Responsibilities:
//
// - Persist Legal Consent Acceptance entities.
// - Retrieve acceptance records by public identity.
// - Retrieve acceptance history by Identity.
// - Preserve deterministic acceptance ordering.
// - Participate in an ambient Prisma transaction.
//
// Transaction boundary:
//
// This repository does NOT create its own Prisma transaction.
//
// All Prisma access is resolved through PrismaTransactionContext.
//
// During registration:
//
// RegisterUserHandler
//     ↓
// PrismaUnitOfWork.execute()
//     ↓
// Create Identity
//     ↓
// Create Legal Consent Acceptance
//     ↓
// PrismaLegalConsentRepository
//     ↓
// Active Prisma transaction
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Prisma Transaction Context
// -----------------------------------------------------------------------------

import {
  PrismaTransactionContext,
  type PrismaClientLike,
} from '../../../../../../infrastructure/database/prisma/prisma-transaction.context';

// -----------------------------------------------------------------------------
// Application Repository Contract
// -----------------------------------------------------------------------------

import type { LegalConsentRepository } from '../../../../application/legal-consent.tokens';

// -----------------------------------------------------------------------------
// Domain Entity
// -----------------------------------------------------------------------------

import { LegalConsentAcceptanceEntity } from '../../../../domain/entities/legal-consent-acceptance.entity';

// -----------------------------------------------------------------------------
// Domain Value Objects
// -----------------------------------------------------------------------------

import type { LegalConsentPublicId } from '../../../../domain/value-objects/legal-consent-public-id.vo';

import type { LegalConsentIdentityId } from '../../../../domain/value-objects/legal-consent-identity-id.vo';

// -----------------------------------------------------------------------------
// Domain Exceptions
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Prisma Mapper
// -----------------------------------------------------------------------------

import { LegalConsentPrismaMapper } from '../mappers/legal-consent-prisma.mapper';

// =============================================================================
// Repository
// =============================================================================

@Injectable()
export class PrismaLegalConsentRepository implements LegalConsentRepository {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    private readonly transactionContext: PrismaTransactionContext,
  ) {}

  // ===========================================================================
  // Current Prisma Client
  // ===========================================================================

  /**
   * Returns the Prisma client appropriate for the current execution context.
   *
   * Inside PrismaUnitOfWork:
   *     Prisma.TransactionClient
   *
   * Outside PrismaUnitOfWork:
   *     PrismaService
   */
  private get prisma(): PrismaClientLike {
    return this.transactionContext.getClient();
  }

  // ===========================================================================
  // Save
  // ===========================================================================

  /**
   * Persists a Legal Consent Acceptance entity.
   *
   * The persisted record is mapped back into the domain entity before
   * being returned.
   */
  public async save(
    acceptance: LegalConsentAcceptanceEntity,
  ): Promise<LegalConsentAcceptanceEntity> {
    const record = await this.prisma.legalConsentAcceptance.create({
      data: LegalConsentPrismaMapper.toPersistence(acceptance),
    });

    return LegalConsentPrismaMapper.toDomain(record);
  }

  // ===========================================================================
  // Find By Public ID
  // ===========================================================================

  /**
   * Retrieves a Legal Consent Acceptance by its public identity.
   */
  public async findByPublicId(
    publicId: LegalConsentPublicId,
  ): Promise<LegalConsentAcceptanceEntity | null> {
    const record = await this.prisma.legalConsentAcceptance.findUnique({
      where: {
        publicId: publicId.value,
      },
    });

    if (record === null) {
      return null;
    }

    return LegalConsentPrismaMapper.toDomain(record);
  }

  // ===========================================================================
  // Find By Identity ID
  // ===========================================================================

  /**
   * Retrieves the legal consent acceptance history for an Identity.
   *
   * Results are ordered by:
   *
   * 1. acceptedAt descending;
   * 2. id descending.
   *
   * The internal Identity database identifier is used because
   * LegalConsentAcceptance.identityId references Identity.id.
   */
  public async findByIdentityId(
    identityId: LegalConsentIdentityId,
  ): Promise<LegalConsentAcceptanceEntity[]> {
    const records = await this.prisma.legalConsentAcceptance.findMany({
      where: {
        identityId: identityId.value,
      },

      orderBy: [
        {
          acceptedAt: 'desc',
        },
        {
          id: 'desc',
        },
      ],
    });

    return records.map((record) => LegalConsentPrismaMapper.toDomain(record));
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default PrismaLegalConsentRepository;
