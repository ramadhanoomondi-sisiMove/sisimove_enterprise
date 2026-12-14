// -----------------------------------------------------------------------------
// SisiMove — Prisma Platform Ownership Repository
// -----------------------------------------------------------------------------
//
// Infrastructure implementation of the PlatformOwnershipRepository contract.
//
// Aggregate boundary:
//
// PlatformOwnershipAggregate
// ├── PlatformOwnerEntity
// ├── PlatformOwnershipChangeRequestEntity[]
// └── PlatformOwnershipAuditEventEntity[]
//
// Responsibilities:
//
// - Persist complete Platform Ownership aggregates.
// - Rehydrate complete Platform Ownership aggregates.
// - Preserve internal persistence identities.
// - Preserve prefixed public domain identities.
// - Preserve the designated singleton owner record.
// - Persist ownership change requests with their aggregate.
// - Persist audit events as append-only records.
// - Preserve ownership record version.
// - Enforce persistence-level singleton integrity.
// - Participate in an ambient Prisma transaction.
// - Acquire a transaction-scoped singleton ownership lock.
//
// Transaction boundary:
//
// This repository does NOT create its own Prisma transaction.
//
// All Prisma access is resolved through PrismaTransactionContext.
//
// When a PrismaUnitOfWork is active:
//
//     Repository
//          ↓
//     PrismaTransactionContext
//          ↓
//     Prisma.TransactionClient
//
// When no UnitOfWork is active:
//
//     Repository
//          ↓
//     PrismaTransactionContext
//          ↓
//     PrismaService
//
// Atomic ownership operations must execute inside PrismaUnitOfWork.
//
// Singleton protection:
//
// The repository uses a PostgreSQL transaction-scoped advisory lock.
// This also protects initial owner provisioning, when no owner row exists
// yet and a normal row-level lock would have nothing to lock.
//
// Audit protection:
//
// Existing audit events are never updated or deleted.
// New audit events are inserted only.
//
// This repository does NOT:
//
// - Resolve Identity records.
// - Validate Identity status.
// - Authorize ownership changes.
// - Execute ownership recovery policy.
// - Manage administrator permissions.
// - Publish domain events.
// - Create repository-owned transactions.
//
// Domain invariants belong to PlatformOwnershipAggregate and its entities.
//
// Mapping belongs to Platform Ownership Prisma mappers.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Transaction Context
// -----------------------------------------------------------------------------

import {
  PrismaTransactionContext,
  type PrismaClientLike,
} from '../../../../../../infrastructure/database/prisma/prisma-transaction.context';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import { PlatformOwnershipAggregate } from '../../../../domain/aggregates/platform-ownership.aggregate';

// -----------------------------------------------------------------------------
// Repository Contract
// -----------------------------------------------------------------------------

import type { PlatformOwnershipRepository } from '../../../../domain/repositories/platform-ownership.repository';

// -----------------------------------------------------------------------------
// Exceptions
// -----------------------------------------------------------------------------

import { PlatformOwnerAlreadyInitializedException } from '../../../../domain/exceptions/platform-owner-already-initialized.exception';

import { PlatformOwnerNotFoundException } from '../../../../domain/exceptions/platform-owner-not-found.exception';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type { PlatformOwnerPublicId } from '../../../../domain/value-objects/platform-owner-public-id.vo';

import type { PlatformOwnerIdentityPublicId } from '../../../../domain/value-objects/platform-owner-identity-public-id.vo';

import type { PlatformOwnershipChangeRequestPublicId } from '../../../../domain/value-objects/platform-ownership-change-request-public-id.vo';

// -----------------------------------------------------------------------------
// Mappers
// -----------------------------------------------------------------------------

import {
  PlatformOwnerPrismaMapper,
  PlatformOwnershipChangeRequestPrismaMapper,
  PlatformOwnershipAuditEventPrismaMapper,
} from '../mappers';

// =============================================================================
// Repository
// =============================================================================

@Injectable()
export class PrismaPlatformOwnershipRepository implements PlatformOwnershipRepository {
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
   *
   *     Prisma.TransactionClient
   *
   * Outside PrismaUnitOfWork:
   *
   *     PrismaService
   */
  private get prisma(): PrismaClientLike {
    return this.transactionContext.getClient();
  }

  // ===========================================================================
  // Singleton Lock
  // ===========================================================================

  /**
   * Acquires a transaction-scoped advisory lock for the primary
   * Platform Ownership record.
   *
   * Must be called inside PrismaUnitOfWork.
   *
   * This lock protects:
   *
   * - Initial Platform Owner provisioning.
   * - Concurrent ownership lifecycle operations.
   * - Concurrent ownership recovery operations.
   *
   * The advisory lock works even when the Platform Owner row does not
   * exist yet.
   *
   * PostgreSQL releases the transaction-scoped lock automatically
   * when the surrounding transaction commits or rolls back.
   */
  public async lock(): Promise<void> {
    const client = this.prisma;

    await client.$queryRawUnsafe<Array<{ pg_advisory_xact_lock: null }>>(
      'SELECT pg_advisory_xact_lock(hashtextextended($1, 0))',
      'SISIMOVE_PRIMARY_OWNER',
    );
  }

  // ===========================================================================
  // Create
  // ===========================================================================

  /**
   * Persists a brand-new Platform Ownership aggregate.
   *
   * Persistence graph:
   *
   * PlatformOwnershipAggregate
   * ├── PlatformOwner
   * ├── PlatformOwnershipChangeRequest[]
   * └── PlatformOwnershipAuditEvent[]
   *
   * The Platform Owner root must be created before its owned records.
   *
   * This method does not create a transaction.
   * Call it inside PrismaUnitOfWork to guarantee atomic persistence.
   */
  public async create(aggregate: PlatformOwnershipAggregate): Promise<void> {
    if (aggregate === undefined) {
      throw new Error('Platform Ownership aggregate is required.');
    }

    // -------------------------------------------------------------------------
    // Verify Singleton Does Not Already Exist
    // -------------------------------------------------------------------------

    const existingOwner = await this.prisma.platformOwner.findUnique({
      where: {
        singletonKey: 'SISIMOVE_PRIMARY_OWNER',
      },
      select: {
        id: true,
      },
    });

    if (existingOwner !== null) {
      throw new PlatformOwnerAlreadyInitializedException(
        'The SisiMove primary Platform Owner has already been initialized.',
      );
    }

    // -------------------------------------------------------------------------
    // Map Aggregate Components
    // -------------------------------------------------------------------------

    const ownerPersistence = PlatformOwnerPrismaMapper.toPersistence(
      aggregate.owner,
    );

    const changeRequestPersistence = aggregate.changeRequests.map((request) =>
      PlatformOwnershipChangeRequestPrismaMapper.toPersistence(request),
    );

    const auditEventPersistence = aggregate.auditEvents.map((event) =>
      PlatformOwnershipAuditEventPrismaMapper.toPersistence(event),
    );

    // -------------------------------------------------------------------------
    // Create Platform Owner Root
    // -------------------------------------------------------------------------

    await this.prisma.platformOwner.create({
      data: ownerPersistence,
    });

    // -------------------------------------------------------------------------
    // Create Ownership Change Requests
    // -------------------------------------------------------------------------

    if (changeRequestPersistence.length > 0) {
      await this.prisma.platformOwnershipChangeRequest.createMany({
        data: changeRequestPersistence,
      });
    }

    // -------------------------------------------------------------------------
    // Create Initial Audit History
    // -------------------------------------------------------------------------

    if (auditEventPersistence.length > 0) {
      await this.prisma.platformOwnershipAuditEvent.createMany({
        data: auditEventPersistence,
      });
    }
  }

  // ===========================================================================
  // Save
  // ===========================================================================

  /**
   * Persists the current state of an existing Platform Ownership aggregate.
   *
   * Persistence strategy:
   *
   * 1. Verify the owner root exists.
   * 2. Verify owner internal and public identities remain stable.
   * 3. Validate ownership version progression.
   * 4. Update the owner root using optimistic concurrency.
   * 5. Synchronize ownership change requests.
   * 6. Append previously unpersisted audit events.
   *
   * Existing audit events are never updated or deleted.
   *
   * No repository-owned transaction is created.
   */
  public async save(aggregate: PlatformOwnershipAggregate): Promise<void> {
    if (aggregate === undefined) {
      throw new Error('Platform Ownership aggregate is required.');
    }

    // -------------------------------------------------------------------------
    // Verify Existing Owner Root
    // -------------------------------------------------------------------------

    const existingOwner = await this.prisma.platformOwner.findUnique({
      where: {
        id: aggregate.owner.id.toString(),
      },
      select: {
        id: true,
        publicId: true,
        singletonKey: true,
        version: true,
      },
    });

    if (existingOwner === null) {
      throw new PlatformOwnerNotFoundException(
        'The Platform Owner record does not exist and cannot be updated.',
      );
    }

    // -------------------------------------------------------------------------
    // Preserve Singleton Integrity
    // -------------------------------------------------------------------------

    if (
      existingOwner.singletonKey !== 'SISIMOVE_PRIMARY_OWNER' ||
      existingOwner.publicId !== aggregate.owner.publicId.value
    ) {
      throw new Error(
        'Platform Ownership persistence identity or singleton key has changed.',
      );
    }

    // -------------------------------------------------------------------------
    // Validate Version Progression
    // -------------------------------------------------------------------------

    const persistedVersion = existingOwner.version;
    const aggregateVersion = aggregate.owner.version;

    if (
      aggregateVersion !== persistedVersion &&
      aggregateVersion !== persistedVersion + 1
    ) {
      throw new Error(
        `Invalid Platform Ownership version progression. Persisted version: ${persistedVersion}; aggregate version: ${aggregateVersion}.`,
      );
    }

    // -------------------------------------------------------------------------
    // Map Owner Root
    // -------------------------------------------------------------------------

    const ownerPersistence = PlatformOwnerPrismaMapper.toPersistence(
      aggregate.owner,
    );

    // -------------------------------------------------------------------------
    // Optimistic Concurrency Update
    // -------------------------------------------------------------------------

    const ownerUpdate = await this.prisma.platformOwner.updateMany({
      where: {
        id: existingOwner.id,
        publicId: existingOwner.publicId,
        singletonKey: 'SISIMOVE_PRIMARY_OWNER',
        version: persistedVersion,
      },

      data: {
        ownerIdentityPublicId: ownerPersistence.ownerIdentityPublicId,

        appointedAt: ownerPersistence.appointedAt,

        appointedByIdentityPublicId:
          ownerPersistence.appointedByIdentityPublicId,

        version: ownerPersistence.version,

        updatedAt: ownerPersistence.updatedAt,
      },
    });

    if (ownerUpdate.count !== 1) {
      throw new Error(
        'Platform Ownership was modified concurrently. Reload the aggregate before retrying.',
      );
    }

    // -------------------------------------------------------------------------
    // Synchronize Ownership Change Requests
    // -------------------------------------------------------------------------

    await this.synchronizeChangeRequests(aggregate);

    // -------------------------------------------------------------------------
    // Append New Audit Events
    // -------------------------------------------------------------------------

    await this.appendAuditEvents(aggregate);
  }

  // ===========================================================================
  // Aggregate Retrieval
  // ===========================================================================

  /**
   * Finds the single primary Platform Ownership aggregate.
   *
   * Rehydrates:
   *
   * - PlatformOwnerEntity.
   * - PlatformOwnershipChangeRequestEntity[].
   * - PlatformOwnershipAuditEventEntity[].
   */
  public async find(): Promise<PlatformOwnershipAggregate | null> {
    const record = await this.prisma.platformOwner.findUnique({
      where: {
        singletonKey: 'SISIMOVE_PRIMARY_OWNER',
      },
    });

    return record === null ? null : this.toAggregate(record);
  }

  /**
   * Finds the complete Platform Ownership aggregate by public identity.
   */
  public async findByPublicId(
    publicId: PlatformOwnerPublicId,
  ): Promise<PlatformOwnershipAggregate | null> {
    const record = await this.prisma.platformOwner.findUnique({
      where: {
        publicId: publicId.value,
      },
    });

    return record === null ? null : this.toAggregate(record);
  }

  /**
   * Finds the complete Platform Ownership aggregate by designated owner
   * Identity public ID.
   *
   * The Identity reference remains opaque.
   *
   * This repository does not query the Identity aggregate.
   */
  public async findByOwnerIdentityPublicId(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): Promise<PlatformOwnershipAggregate | null> {
    const record = await this.prisma.platformOwner.findUnique({
      where: {
        ownerIdentityPublicId: identityPublicId.value,
      },
    });

    return record === null ? null : this.toAggregate(record);
  }

  /**
   * Finds the complete Platform Ownership aggregate associated with
   * an ownership change request.
   *
   * The Prisma schema intentionally has no relation between the
   * Platform Owner and ownership change request models.
   *
   * Therefore, the request is located first, followed by the singleton
   * Platform Owner aggregate.
   */
  public async findByChangeRequestPublicId(
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
  ): Promise<PlatformOwnershipAggregate | null> {
    const request = await this.prisma.platformOwnershipChangeRequest.findUnique(
      {
        where: {
          publicId: changeRequestPublicId.value,
        },
        select: {
          id: true,
        },
      },
    );

    if (request === null) {
      return null;
    }

    const owner = await this.prisma.platformOwner.findUnique({
      where: {
        singletonKey: 'SISIMOVE_PRIMARY_OWNER',
      },
    });

    if (owner === null) {
      throw new Error(
        `Ownership change request "${changeRequestPublicId.value}" exists without its Platform Owner aggregate.`,
      );
    }

    return this.toAggregate(owner);
  }

  // ===========================================================================
  // Existence
  // ===========================================================================

  /**
   * Determines whether the primary Platform Owner has been initialized.
   */
  public async exists(): Promise<boolean> {
    const count = await this.prisma.platformOwner.count({
      where: {
        singletonKey: 'SISIMOVE_PRIMARY_OWNER',
      },
    });

    return count > 0;
  }

  /**
   * Determines whether a Platform Owner record exists by public identity.
   */
  public async existsByPublicId(
    publicId: PlatformOwnerPublicId,
  ): Promise<boolean> {
    const count = await this.prisma.platformOwner.count({
      where: {
        publicId: publicId.value,
      },
    });

    return count > 0;
  }

  /**
   * Determines whether an Identity is the designated Platform Owner.
   *
   * No Identity database lookup is performed.
   */
  public async existsByOwnerIdentityPublicId(
    identityPublicId: PlatformOwnerIdentityPublicId,
  ): Promise<boolean> {
    const count = await this.prisma.platformOwner.count({
      where: {
        ownerIdentityPublicId: identityPublicId.value,
      },
    });

    return count > 0;
  }

  /**
   * Determines whether an ownership change request exists.
   */
  public async existsByChangeRequestPublicId(
    changeRequestPublicId: PlatformOwnershipChangeRequestPublicId,
  ): Promise<boolean> {
    const count = await this.prisma.platformOwnershipChangeRequest.count({
      where: {
        publicId: changeRequestPublicId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Change Request Synchronization
  // ===========================================================================

  /**
   * Synchronizes aggregate-owned ownership change requests.
   *
   * Existing request internal and public identities are preserved.
   *
   * Request lifecycle changes are persisted through upsert.
   * Requests absent from the aggregate are never physically deleted.
   *
   * Existing records are located using their unique internal ID.
   * Nullable database fields are explicitly normalized to null.
   */
  private async synchronizeChangeRequests(
    aggregate: PlatformOwnershipAggregate,
  ): Promise<void> {
    for (const request of aggregate.changeRequests) {
      const persistence =
        PlatformOwnershipChangeRequestPrismaMapper.toPersistence(request);

      // -----------------------------------------------------------------------
      // Stable Entity Identifiers
      // -----------------------------------------------------------------------

      const requestId = request.id.value;
      const requestPublicId = request.publicId.value;

      // -----------------------------------------------------------------------
      // Verify Existing Request Identity
      // -----------------------------------------------------------------------

      const existing =
        await this.prisma.platformOwnershipChangeRequest.findUnique({
          where: {
            id: requestId,
          },
          select: {
            id: true,
            publicId: true,
          },
        });

      if (existing !== null && existing.publicId !== requestPublicId) {
        throw new Error(
          `Ownership change request internal identity "${requestId}" is associated with a different public identity.`,
        );
      }

      // -----------------------------------------------------------------------
      // Create or Update
      // -----------------------------------------------------------------------

      await this.prisma.platformOwnershipChangeRequest.upsert({
        where: {
          id: requestId,
        },

        create: {
          ...persistence,
          id: requestId,
          publicId: requestPublicId,

          reviewedByIdentityPublicId:
            request.reviewedByIdentityPublicId?.value ?? null,

          reviewedAt: request.reviewedAt ?? null,

          rejectionReason: request.rejectionReason ?? null,

          expiresAt: request.expiresAt ?? null,

          completedAt: request.completedAt ?? null,
        },

        update: {
          currentOwnerIdentityPublicId:
            request.currentOwnerIdentityPublicId.value,

          proposedOwnerIdentityPublicId:
            request.proposedOwnerIdentityPublicId.value,

          requestedByIdentityPublicId:
            request.requestedByIdentityPublicId.value,

          reason: request.reason.value,

          status: request.status.value,

          reviewedByIdentityPublicId:
            request.reviewedByIdentityPublicId?.value ?? null,

          reviewedAt: request.reviewedAt ?? null,

          rejectionReason: request.rejectionReason ?? null,

          expiresAt: request.expiresAt ?? null,

          completedAt: request.completedAt ?? null,

          updatedAt: request.updatedAt,
        },
      });
    }
  }

  // ===========================================================================
  // Append-Only Audit Persistence
  // ===========================================================================

  /**
   * Appends audit events that have not already been persisted.
   *
   * Existing audit events are never updated or deleted.
   *
   * PostgreSQL duplicate handling protects retries where the same
   * immutable audit event is submitted more than once.
   */
  private async appendAuditEvents(
    aggregate: PlatformOwnershipAggregate,
  ): Promise<void> {
    const persistence = aggregate.auditEvents.map((event) =>
      PlatformOwnershipAuditEventPrismaMapper.toPersistence(event),
    );

    if (persistence.length === 0) {
      return;
    }

    await this.prisma.platformOwnershipAuditEvent.createMany({
      data: persistence,
      skipDuplicates: true,
    });
  }

  // ===========================================================================
  // Aggregate Reconstruction
  // ===========================================================================

  /**
   * Rehydrates the complete Platform Ownership aggregate.
   *
   * The owner root and its owned records are loaded independently because
   * the Prisma schema intentionally does not define cascading relations
   * between these records.
   *
   * All components are reconstructed through their dedicated mappers.
   *
   * Rehydration does not execute ownership transitions or publish events.
   */
  private async toAggregate(
    ownerRecord: NonNullable<
      Awaited<ReturnType<PrismaClientLike['platformOwner']['findUnique']>>
    >,
  ): Promise<PlatformOwnershipAggregate> {
    const [changeRequestRecords, auditEventRecords] = await Promise.all([
      this.prisma.platformOwnershipChangeRequest.findMany({
        orderBy: [
          {
            createdAt: 'asc',
          },
          {
            id: 'asc',
          },
        ],
      }),

      this.prisma.platformOwnershipAuditEvent.findMany({
        orderBy: [
          {
            createdAt: 'asc',
          },
          {
            id: 'asc',
          },
        ],
      }),
    ]);

    // -------------------------------------------------------------------------
    // Owner
    // -------------------------------------------------------------------------

    const owner = PlatformOwnerPrismaMapper.toDomain(ownerRecord);

    // -------------------------------------------------------------------------
    // Ownership Change Requests
    // -------------------------------------------------------------------------

    const changeRequests = changeRequestRecords.map((record) =>
      PlatformOwnershipChangeRequestPrismaMapper.toDomain(record),
    );

    // -------------------------------------------------------------------------
    // Audit Events
    // -------------------------------------------------------------------------

    const auditEvents = auditEventRecords.map((record) =>
      PlatformOwnershipAuditEventPrismaMapper.toDomain(record),
    );

    // -------------------------------------------------------------------------
    // Aggregate Rehydration
    // -------------------------------------------------------------------------

    return PlatformOwnershipAggregate.rehydrate(
      owner,
      changeRequests,
      auditEvents,
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default PrismaPlatformOwnershipRepository;
