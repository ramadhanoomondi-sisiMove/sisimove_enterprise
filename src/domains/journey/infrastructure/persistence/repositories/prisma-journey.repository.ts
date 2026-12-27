// src/domains/journey/infrastructure/persistence/repositories/prisma-journey.repository.ts

// -----------------------------------------------------------------------------
// Prisma
// -----------------------------------------------------------------------------

import { Injectable } from '@nestjs/common';
import { Prisma, $Enums } from '@prisma/client';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import {
  PrismaTransactionContext,
  type PrismaClientLike,
} from '../../../../../infrastructure/database/prisma/prisma-transaction.context';

// -----------------------------------------------------------------------------
// Aggregate
// -----------------------------------------------------------------------------

import { JourneyAggregate } from '../../../domain/aggregates/journey.aggregate';

// -----------------------------------------------------------------------------
// Entities
// -----------------------------------------------------------------------------

import type { JourneyEntity } from '../../../domain/entities/journey.entity';
import type { JourneyCorridorEntity } from '../../../domain/entities/journey-corridor.entity';
import type { JourneyWaypointEntity } from '../../../domain/entities/journey-waypoint.entity';
import type { JourneyScheduleEntity } from '../../../domain/entities/journey-schedule.entity';
import type { JourneyVehicleEntity } from '../../../domain/entities/journey-vehicle.entity';
import type { JourneyCapacityEntity } from '../../../domain/entities/journey-capacity.entity';
import type { JourneyPricingEntity } from '../../../domain/entities/journey-pricing.entity';
import type { JourneyPreferencesEntity } from '../../../domain/entities/journey-preferences.entity';
import type { JourneyAssetEntity } from '../../../domain/entities/journey-asset.entity';

// -----------------------------------------------------------------------------
// Repository
// -----------------------------------------------------------------------------

import type {
  JourneyRepository,
  PublicJourneyDiscoveryFilters,
} from '../../../domain/repositories/journey.repository';

// -----------------------------------------------------------------------------
// Value Objects
// -----------------------------------------------------------------------------

import type {
  JourneyAssetId,
  JourneyAssetPublicId,
  JourneyAssetPublicIdReference,
  JourneyCapacityId,
  JourneyCapacityPublicId,
  JourneyCorridorId,
  JourneyCorridorPublicId,
  JourneyId,
  JourneyPreferencesId,
  JourneyPreferencesPublicId,
  JourneyPricingId,
  JourneyPricingPublicId,
  JourneyProviderPublicId,
  JourneyPublicId,
  JourneyScheduleId,
  JourneySchedulePublicId,
  JourneyStatusValueObject,
  JourneyVehicleId,
  JourneyVehiclePublicId,
  JourneyWaypointId,
  JourneyWaypointPublicId,
} from '../../../domain/value-objects';

// -----------------------------------------------------------------------------
// Mapper
// -----------------------------------------------------------------------------

import {
  JourneyPrismaMapper,
  type JourneyWithComponents,
} from '../mappers/journey-prisma.mapper';

// =============================================================================
// Repository
// =============================================================================

/**
 * Prisma persistence implementation for the Journey aggregate.
 *
 * Transaction boundary:
 *
 * This repository deliberately does NOT create its own Prisma transaction.
 *
 * All database access is resolved through PrismaTransactionContext so that
 * the repository automatically participates in the ambient transaction when
 * the application layer executes the operation through PrismaUnitOfWork.
 *
 * This is important for Journey workflows that coordinate multiple persistence
 * operations, such as booking confirmation, capacity reservation, journey
 * lifecycle changes, and other cross-domain workflows.
 *
 * Outside an ambient UnitOfWork transaction, PrismaTransactionContext falls
 * back to the normal Prisma client.
 */
@Injectable()
export class PrismaJourneyRepository implements JourneyRepository {
  public constructor(
    private readonly transactionContext: PrismaTransactionContext,
  ) {}

  // ===========================================================================
  // Ambient Prisma Client
  // ===========================================================================

  /**
   * Resolve the Prisma client currently active for this execution context.
   *
   * When a PrismaUnitOfWork is active, this returns its transaction-scoped
   * Prisma client.
   *
   * Otherwise it returns the application's normal Prisma client.
   *
   * Repositories therefore remain transaction-agnostic and never own the
   * transaction boundary themselves.
   */
  private get prisma(): PrismaClientLike {
    return this.transactionContext.getClient();
  }

  // ===========================================================================
  // Prisma Enum Boundary
  // ===========================================================================

  private toPrismaJourneyStatus(value: string): $Enums.JourneyStatus {
    return value as $Enums.JourneyStatus;
  }

  private toPrismaJourneyWaypointType(
    value: string,
  ): $Enums.JourneyWaypointType {
    return value as $Enums.JourneyWaypointType;
  }

  private toPrismaJourneySmokingPolicy(
    value: string,
  ): $Enums.JourneySmokingPolicy {
    return value as $Enums.JourneySmokingPolicy;
  }

  private toPrismaJourneyPetsPolicy(value: string): $Enums.JourneyPetsPolicy {
    return value as $Enums.JourneyPetsPolicy;
  }

  private toPrismaJourneyLuggagePolicy(
    value: string,
  ): $Enums.JourneyLuggagePolicy {
    return value as $Enums.JourneyLuggagePolicy;
  }

  private toPrismaJourneyConversationPreference(
    value: string,
  ): $Enums.JourneyConversationPreference {
    return value as $Enums.JourneyConversationPreference;
  }

  private toPrismaJourneyMusicPreference(
    value: string,
  ): $Enums.JourneyMusicPreference {
    return value as $Enums.JourneyMusicPreference;
  }

  private toPrismaJourneyAssetType(value: string): $Enums.JourneyAssetType {
    return value as $Enums.JourneyAssetType;
  }

  // ===========================================================================
  // Public Marketplace Statuses
  // ===========================================================================
  //
  // Public discovery is intentionally broader than PUBLISHED.
  //
  // A Journey remains marketplace-visible while it is in any of these states,
  // provided its scheduled departure time has not elapsed.
  //
  // EXPIRED is NOT required for removing a Journey from public discovery.
  // A Journey may remain persisted as PUBLISHED after departure and still be
  // hidden by the repository's departureAt > now predicate.
  //
  // ===========================================================================

  private readonly publicMarketplaceStatuses: $Enums.JourneyStatus[] = [
    this.toPrismaJourneyStatus('PUBLISHED'),
    this.toPrismaJourneyStatus('FULL'),
    this.toPrismaJourneyStatus('BOARDING'),
    this.toPrismaJourneyStatus('IN_PROGRESS'),
    this.toPrismaJourneyStatus('COMPLETION_PENDING'),
  ];

  // ===========================================================================
  // Include Graph
  // ===========================================================================

  private readonly include = {
    corridor: {
      include: {
        waypoints: {
          orderBy: {
            sequence: 'asc' as const,
          },
        },
      },
    },

    schedule: true,

    vehicle: true,

    capacity: true,

    pricing: true,

    preferences: true,

    assets: {
      orderBy: {
        sortOrder: 'asc' as const,
      },
    },
  } satisfies Prisma.JourneyInclude;

  // ===========================================================================
  // Aggregate Persistence
  // ===========================================================================

  /**
   * Persist the complete Journey aggregate.
   *
   * IMPORTANT:
   *
   * This method intentionally does not call `$transaction()`.
   *
   * The application layer owns the transaction boundary through
   * PrismaUnitOfWork. Every operation below therefore uses `this.prisma`,
   * which resolves to the current transaction-scoped client when one exists.
   *
   * The aggregate is persisted as a complete graph:
   *
   *   Journey
   *     ├── Corridor
   *     │     └── Waypoints
   *     ├── Schedule
   *     ├── Vehicle
   *     ├── Capacity
   *     ├── Pricing
   *     ├── Preferences
   *     └── Assets
   *
   * Child collections that are aggregate-owned are replaced from the
   * aggregate state so the database representation remains synchronized with
   * the rehydrated domain aggregate.
   */
  public async save(aggregate: JourneyAggregate): Promise<void> {
    if (aggregate === undefined) {
      throw new Error('Journey aggregate is required.');
    }

    const persistence = JourneyPrismaMapper.toPersistence(aggregate);

    const journeyId = persistence.journey.id;

    // =========================================================================
    // Journey
    // =========================================================================

    await this.prisma.journey.upsert({
      where: {
        id: journeyId,
      },

      create: {
        id: persistence.journey.id,
        publicId: persistence.journey.publicId,
        providerPublicId: persistence.journey.providerPublicId,

        status: this.toPrismaJourneyStatus(persistence.journey.status),

        publishedAt: persistence.journey.publishedAt,
        startedAt: persistence.journey.startedAt,
        completionRequestedAt: persistence.journey.completionRequestedAt,
        completedAt: persistence.journey.completedAt,
        cancelledAt: persistence.journey.cancelledAt,
        expiredAt: persistence.journey.expiredAt,

        version: persistence.journey.version,

        createdAt: persistence.journey.createdAt,
        updatedAt: persistence.journey.updatedAt,

        vehicleId: null,
      },

      update: {
        publicId: persistence.journey.publicId,
        providerPublicId: persistence.journey.providerPublicId,

        status: this.toPrismaJourneyStatus(persistence.journey.status),

        publishedAt: persistence.journey.publishedAt,
        startedAt: persistence.journey.startedAt,
        completionRequestedAt: persistence.journey.completionRequestedAt,
        completedAt: persistence.journey.completedAt,
        cancelledAt: persistence.journey.cancelledAt,
        expiredAt: persistence.journey.expiredAt,

        version: persistence.journey.version,
        updatedAt: persistence.journey.updatedAt,
      },
    });

    // =========================================================================
    // Corridor
    // =========================================================================

    if (persistence.corridor !== undefined) {
      const corridor = persistence.corridor;

      await this.prisma.journeyCorridor.upsert({
        where: {
          journeyId,
        },

        create: {
          id: corridor.id,
          publicId: corridor.publicId,

          journeyId: corridor.journeyId,

          originName: corridor.originName,
          destinationName: corridor.destinationName,

          originLatitude: corridor.originLatitude,
          originLongitude: corridor.originLongitude,

          destinationLatitude: corridor.destinationLatitude,
          destinationLongitude: corridor.destinationLongitude,

          corridorKey: corridor.corridorKey,

          createdAt: corridor.createdAt,
          updatedAt: corridor.updatedAt,
        },

        update: {
          publicId: corridor.publicId,

          originName: corridor.originName,
          destinationName: corridor.destinationName,

          originLatitude: corridor.originLatitude,
          originLongitude: corridor.originLongitude,

          destinationLatitude: corridor.destinationLatitude,
          destinationLongitude: corridor.destinationLongitude,

          corridorKey: corridor.corridorKey,

          updatedAt: corridor.updatedAt,
        },
      });

      // -----------------------------------------------------------------------
      // Replace waypoint set
      // -----------------------------------------------------------------------

      await this.prisma.journeyWaypoint.deleteMany({
        where: {
          corridorId: corridor.id,
        },
      });

      const waypoints = aggregate.waypoints;

      if (waypoints.length > 0) {
        await this.prisma.journeyWaypoint.createMany({
          data: waypoints.map((waypoint) => ({
            id: waypoint.id.toString(),
            publicId: waypoint.publicId.value,

            corridorId: corridor.id,

            type: this.toPrismaJourneyWaypointType(waypoint.type.value),

            sequence: waypoint.sequence.value,

            name: waypoint.name.value,

            latitude: waypoint.latitude.value,
            longitude: waypoint.longitude.value,

            pickupAllowed: waypoint.pickupAllowed,
            dropoffAllowed: waypoint.dropoffAllowed,

            createdAt: waypoint.createdAt,
            updatedAt: waypoint.updatedAt,
          })),
        });
      }
    } else {
      await this.prisma.journeyCorridor.deleteMany({
        where: {
          journeyId,
        },
      });
    }

    // =========================================================================
    // Schedule
    // =========================================================================

    if (persistence.schedule !== undefined) {
      await this.prisma.journeySchedule.upsert({
        where: {
          journeyId,
        },

        create: persistence.schedule,

        update: {
          publicId: persistence.schedule.publicId,

          departureAt: persistence.schedule.departureAt,
          arrivalAt: persistence.schedule.arrivalAt,

          timezone: persistence.schedule.timezone,

          updatedAt: persistence.schedule.updatedAt,
        },
      });
    } else {
      await this.prisma.journeySchedule.deleteMany({
        where: {
          journeyId,
        },
      });
    }

    // =========================================================================
    // Vehicle
    // =========================================================================

    if (persistence.vehicle !== undefined) {
      await this.prisma.journeyVehicle.upsert({
        where: {
          id: persistence.vehicle.id,
        },

        create: persistence.vehicle,

        update: {
          publicId: persistence.vehicle.publicId,

          make: persistence.vehicle.make,
          model: persistence.vehicle.model,

          year: persistence.vehicle.year,
          color: persistence.vehicle.color,
          registration: persistence.vehicle.registration,

          assetPublicId: persistence.vehicle.assetPublicId,

          updatedAt: persistence.vehicle.updatedAt,
        },
      });

      await this.prisma.journey.update({
        where: {
          id: journeyId,
        },

        data: {
          vehicleId: persistence.vehicle.id,
        },
      });
    } else {
      await this.prisma.journey.update({
        where: {
          id: journeyId,
        },

        data: {
          vehicleId: null,
        },
      });
    }

    // =========================================================================
    // Capacity
    // =========================================================================

    if (persistence.capacity !== undefined) {
      await this.prisma.journeyCapacity.upsert({
        where: {
          journeyId,
        },

        create: persistence.capacity,

        update: {
          publicId: persistence.capacity.publicId,

          totalSeats: persistence.capacity.totalSeats,
          bookedSeats: persistence.capacity.bookedSeats,

          updatedAt: persistence.capacity.updatedAt,
        },
      });
    } else {
      await this.prisma.journeyCapacity.deleteMany({
        where: {
          journeyId,
        },
      });
    }

    // =========================================================================
    // Pricing
    // =========================================================================

    if (persistence.pricing !== undefined) {
      await this.prisma.journeyPricing.upsert({
        where: {
          journeyId,
        },

        create: persistence.pricing,

        update: {
          publicId: persistence.pricing.publicId,

          amount: persistence.pricing.amount,
          currency: persistence.pricing.currency,

          updatedAt: persistence.pricing.updatedAt,
        },
      });
    } else {
      await this.prisma.journeyPricing.deleteMany({
        where: {
          journeyId,
        },
      });
    }

    // =========================================================================
    // Preferences
    // =========================================================================

    if (persistence.preferences !== undefined) {
      await this.prisma.journeyPreferences.upsert({
        where: {
          journeyId,
        },

        create: {
          ...persistence.preferences,

          smoking: this.toPrismaJourneySmokingPolicy(
            persistence.preferences.smoking,
          ),

          pets: this.toPrismaJourneyPetsPolicy(persistence.preferences.pets),

          luggage: this.toPrismaJourneyLuggagePolicy(
            persistence.preferences.luggage,
          ),

          conversation: this.toPrismaJourneyConversationPreference(
            persistence.preferences.conversation,
          ),

          music: this.toPrismaJourneyMusicPreference(
            persistence.preferences.music,
          ),
        },

        update: {
          publicId: persistence.preferences.publicId,

          smoking: this.toPrismaJourneySmokingPolicy(
            persistence.preferences.smoking,
          ),

          pets: this.toPrismaJourneyPetsPolicy(persistence.preferences.pets),

          luggage: this.toPrismaJourneyLuggagePolicy(
            persistence.preferences.luggage,
          ),

          conversation: this.toPrismaJourneyConversationPreference(
            persistence.preferences.conversation,
          ),

          music: this.toPrismaJourneyMusicPreference(
            persistence.preferences.music,
          ),

          updatedAt: persistence.preferences.updatedAt,
        },
      });
    } else {
      await this.prisma.journeyPreferences.deleteMany({
        where: {
          journeyId,
        },
      });
    }

    // =========================================================================
    // Assets
    // =========================================================================

    await this.prisma.journeyAsset.deleteMany({
      where: {
        journeyId,
      },
    });

    if (persistence.assets.length > 0) {
      await this.prisma.journeyAsset.createMany({
        data: persistence.assets.map((asset) => ({
          id: asset.id,
          publicId: asset.publicId,
          journeyId: asset.journeyId,
          assetPublicId: asset.assetPublicId,

          type: this.toPrismaJourneyAssetType(asset.type),

          sortOrder: asset.sortOrder,

          createdAt: asset.createdAt,
          updatedAt: asset.updatedAt,
        })),
      });
    }
  }

  // ===========================================================================
  // Aggregate Lookup
  // ===========================================================================

  public async findById(id: JourneyId): Promise<JourneyAggregate | null> {
    const record = await this.prisma.journey.findUnique({
      where: {
        id: id.value,
      },
      include: this.include,
    });

    return record === null ? null : this.toAggregate(record);
  }

  public async findByPublicId(
    publicId: JourneyPublicId,
  ): Promise<JourneyAggregate | null> {
    const record = await this.prisma.journey.findUnique({
      where: {
        publicId: publicId.value,
      },
      include: this.include,
    });

    return record === null ? null : this.toAggregate(record);
  }

  /**
   * Find a Journey aggregate by its public identifier while enforcing provider
   * ownership in the database query.
   *
   * Applying both predicates in one query prevents a provider-scoped detail
   * request from loading a Journey that belongs to another provider.
   */
  public async findByPublicIdAndProviderPublicId(
    publicId: JourneyPublicId,
    providerPublicId: JourneyProviderPublicId,
  ): Promise<JourneyAggregate | null> {
    const record = await this.prisma.journey.findFirst({
      where: {
        publicId: publicId.value,
        providerPublicId: providerPublicId.value,
      },
      include: this.include,
    });

    return record === null ? null : this.toAggregate(record);
  }

  public async findAllAggregates(): Promise<JourneyAggregate[]> {
    const records = await this.prisma.journey.findMany({
      include: this.include,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) => this.toAggregate(record));
  }

  public async findByProviderPublicId(
    providerPublicId: JourneyProviderPublicId,
  ): Promise<JourneyAggregate[]> {
    const records = await this.prisma.journey.findMany({
      where: {
        providerPublicId: providerPublicId.value,
      },
      include: this.include,
      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) => this.toAggregate(record));
  }

  // ===========================================================================
  // Delete / Exists
  // ===========================================================================

  public async delete(id: JourneyId): Promise<void> {
    await this.prisma.journey.delete({
      where: {
        id: id.value,
      },
    });
  }

  public async exists(id: JourneyId): Promise<boolean> {
    const count = await this.prisma.journey.count({
      where: {
        id: id.value,
      },
    });

    return count > 0;
  }

  public async existsByPublicId(publicId: JourneyPublicId): Promise<boolean> {
    const count = await this.prisma.journey.count({
      where: {
        publicId: publicId.value,
      },
    });

    return count > 0;
  }

  public async existsByProviderPublicId(
    providerPublicId: JourneyProviderPublicId,
  ): Promise<boolean> {
    const count = await this.prisma.journey.count({
      where: {
        providerPublicId: providerPublicId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Journey Entity Queries
  // ===========================================================================

  public async findJourneyById(id: JourneyId): Promise<JourneyEntity | null> {
    const record = await this.prisma.journey.findUnique({
      where: {
        id: id.value,
      },
    });

    return record === null ? null : JourneyPrismaMapper.toDomain(record);
  }

  public async findJourneyByPublicId(
    publicId: JourneyPublicId,
  ): Promise<JourneyEntity | null> {
    const record = await this.prisma.journey.findUnique({
      where: {
        publicId: publicId.value,
      },
    });

    return record === null ? null : JourneyPrismaMapper.toDomain(record);
  }

  /**
   * Find only a currently publicly discoverable Journey.
   *
   * Public visibility requires:
   *
   *   1. marketplace-visible lifecycle status;
   *   2. schedule.departureAt > now.
   *
   * The lifecycle status does not need to be EXPIRED for the Journey to
   * disappear from public discovery.
   */
  public async findPublicJourneyByPublicId(
    publicId: JourneyPublicId,
  ): Promise<JourneyEntity | null> {
    const now = new Date();

    const record = await this.prisma.journey.findFirst({
      where: {
        publicId: publicId.value,

        status: {
          in: this.publicMarketplaceStatuses,
        },

        schedule: {
          is: {
            departureAt: {
              gt: now,
            },
          },
        },
      },

      include: this.include,
    });

    return record === null ? null : JourneyPrismaMapper.toDomain(record);
  }

  public async findJourneysByProviderPublicId(
    providerPublicId: JourneyProviderPublicId,
  ): Promise<JourneyEntity[]> {
    const records = await this.prisma.journey.findMany({
      where: {
        providerPublicId: providerPublicId.value,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) => JourneyPrismaMapper.toDomain(record));
  }

  public async findJourneysByProvider(
    providerPublicId: JourneyProviderPublicId,
  ): Promise<JourneyEntity[]> {
    return this.findJourneysByProviderPublicId(providerPublicId);
  }

  public async findJourneysByStatus(
    status: JourneyStatusValueObject,
  ): Promise<JourneyEntity[]> {
    const records = await this.prisma.journey.findMany({
      where: {
        status: this.toPrismaJourneyStatus(status.value),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) => JourneyPrismaMapper.toDomain(record));
  }

  public async findJourneysByProviderAndStatus(
    providerPublicId: JourneyProviderPublicId,
    status: JourneyStatusValueObject,
  ): Promise<JourneyEntity[]> {
    const records = await this.prisma.journey.findMany({
      where: {
        providerPublicId: providerPublicId.value,
        status: this.toPrismaJourneyStatus(status.value),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return records.map((record) => JourneyPrismaMapper.toDomain(record));
  }

  /**
   * Counts journeys considered active by the Admin Overview.
   *
   * Uses a database count query without hydrating Journey entities.
   * The criteria match JourneyStatusValueObject.isActive.
   * Departure time does not affect this count.
   */
  public async countActive(): Promise<number> {
    return this.prisma.journey.count({
      where: {
        status: {
          in: [
            $Enums.JourneyStatus.PUBLISHED,
            $Enums.JourneyStatus.FULL,
            $Enums.JourneyStatus.BOARDING,
            $Enums.JourneyStatus.IN_PROGRESS,
            $Enums.JourneyStatus.COMPLETION_PENDING,
          ],
        },
      },
    });
  }

  // ===========================================================================
  // Corridor
  // ===========================================================================

  public async findCorridor(
    journeyId: JourneyId,
  ): Promise<JourneyCorridorEntity | null> {
    const record = await this.prisma.journeyCorridor.findUnique({
      where: {
        journeyId: journeyId.value,
      },
      include: {
        waypoints: {
          orderBy: {
            sequence: 'asc',
          },
        },
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyCorridorEntity);
  }

  public async findCorridorById(
    journeyId: JourneyId,
    corridorId: JourneyCorridorId,
  ): Promise<JourneyCorridorEntity | null> {
    const record = await this.prisma.journeyCorridor.findFirst({
      where: {
        id: corridorId.value,
        journeyId: journeyId.value,
      },
      include: {
        waypoints: {
          orderBy: {
            sequence: 'asc',
          },
        },
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyCorridorEntity);
  }

  public async findCorridorByPublicId(
    journeyId: JourneyId,
    corridorPublicId: JourneyCorridorPublicId,
  ): Promise<JourneyCorridorEntity | null> {
    const record = await this.prisma.journeyCorridor.findFirst({
      where: {
        publicId: corridorPublicId.value,
        journeyId: journeyId.value,
      },
      include: {
        waypoints: {
          orderBy: {
            sequence: 'asc',
          },
        },
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyCorridorEntity);
  }

  public async existsCorridor(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeyCorridor.count({
      where: {
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Waypoints
  // ===========================================================================

  public async findWaypointById(
    journeyId: JourneyId,
    waypointId: JourneyWaypointId,
  ): Promise<JourneyWaypointEntity | null> {
    const record = await this.prisma.journeyWaypoint.findFirst({
      where: {
        id: waypointId.value,
        corridor: {
          journeyId: journeyId.value,
        },
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyWaypointEntity);
  }

  public async findWaypointByPublicId(
    journeyId: JourneyId,
    waypointPublicId: JourneyWaypointPublicId,
  ): Promise<JourneyWaypointEntity | null> {
    const record = await this.prisma.journeyWaypoint.findFirst({
      where: {
        publicId: waypointPublicId.value,
        corridor: {
          journeyId: journeyId.value,
        },
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyWaypointEntity);
  }

  public async findWaypoints(
    journeyId: JourneyId,
  ): Promise<JourneyWaypointEntity[]> {
    const records = await this.prisma.journeyWaypoint.findMany({
      where: {
        corridor: {
          journeyId: journeyId.value,
        },
      },
      orderBy: {
        sequence: 'asc',
      },
    });

    return records.map(
      (record) =>
        JourneyPrismaMapper.toDomainComponent(record) as JourneyWaypointEntity,
    );
  }

  public async existsWaypoint(
    journeyId: JourneyId,
    waypointId: JourneyWaypointId,
  ): Promise<boolean> {
    const count = await this.prisma.journeyWaypoint.count({
      where: {
        id: waypointId.value,
        corridor: {
          journeyId: journeyId.value,
        },
      },
    });

    return count > 0;
  }

  public async existsWaypointByPublicId(
    journeyId: JourneyId,
    waypointPublicId: JourneyWaypointPublicId,
  ): Promise<boolean> {
    const count = await this.prisma.journeyWaypoint.count({
      where: {
        publicId: waypointPublicId.value,
        corridor: {
          journeyId: journeyId.value,
        },
      },
    });

    return count > 0;
  }

  public async existsWaypoints(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeyWaypoint.count({
      where: {
        corridor: {
          journeyId: journeyId.value,
        },
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Schedule
  // ===========================================================================

  public async findSchedule(
    journeyId: JourneyId,
  ): Promise<JourneyScheduleEntity | null> {
    const record = await this.prisma.journeySchedule.findUnique({
      where: {
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyScheduleEntity);
  }

  public async findScheduleById(
    journeyId: JourneyId,
    scheduleId: JourneyScheduleId,
  ): Promise<JourneyScheduleEntity | null> {
    const record = await this.prisma.journeySchedule.findFirst({
      where: {
        id: scheduleId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyScheduleEntity);
  }

  public async findScheduleByPublicId(
    journeyId: JourneyId,
    schedulePublicId: JourneySchedulePublicId,
  ): Promise<JourneyScheduleEntity | null> {
    const record = await this.prisma.journeySchedule.findFirst({
      where: {
        publicId: schedulePublicId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyScheduleEntity);
  }

  public async existsSchedule(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeySchedule.count({
      where: {
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Vehicle
  // ===========================================================================

  public async findVehicle(
    journeyId: JourneyId,
  ): Promise<JourneyVehicleEntity | null> {
    const journey = await this.prisma.journey.findUnique({
      where: {
        id: journeyId.value,
      },
      include: {
        vehicle: true,
      },
    });

    if (journey?.vehicle === null || journey?.vehicle === undefined) {
      return null;
    }

    return JourneyPrismaMapper.toDomainComponent(
      journey.vehicle,
    ) as JourneyVehicleEntity;
  }

  public async findVehicleById(
    journeyId: JourneyId,
    vehicleId: JourneyVehicleId,
  ): Promise<JourneyVehicleEntity | null> {
    const vehicle = await this.prisma.journeyVehicle.findFirst({
      where: {
        id: vehicleId.value,
        journeys: {
          some: {
            id: journeyId.value,
          },
        },
      },
    });

    return vehicle === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          vehicle,
        ) as JourneyVehicleEntity);
  }

  public async findVehicleByPublicId(
    journeyId: JourneyId,
    vehiclePublicId: JourneyVehiclePublicId,
  ): Promise<JourneyVehicleEntity | null> {
    const vehicle = await this.prisma.journeyVehicle.findFirst({
      where: {
        publicId: vehiclePublicId.value,
        journeys: {
          some: {
            id: journeyId.value,
          },
        },
      },
    });

    return vehicle === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          vehicle,
        ) as JourneyVehicleEntity);
  }

  public async existsVehicle(journeyId: JourneyId): Promise<boolean> {
    const journey = await this.prisma.journey.findFirst({
      where: {
        id: journeyId.value,
        vehicleId: {
          not: null,
        },
      },
      select: {
        id: true,
      },
    });

    return journey !== null;
  }

  // ===========================================================================
  // Capacity
  // ===========================================================================

  public async findCapacity(
    journeyId: JourneyId,
  ): Promise<JourneyCapacityEntity | null> {
    const record = await this.prisma.journeyCapacity.findUnique({
      where: {
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyCapacityEntity);
  }

  public async findCapacityById(
    journeyId: JourneyId,
    capacityId: JourneyCapacityId,
  ): Promise<JourneyCapacityEntity | null> {
    const record = await this.prisma.journeyCapacity.findFirst({
      where: {
        id: capacityId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyCapacityEntity);
  }

  public async findCapacityByPublicId(
    journeyId: JourneyId,
    capacityPublicId: JourneyCapacityPublicId,
  ): Promise<JourneyCapacityEntity | null> {
    const record = await this.prisma.journeyCapacity.findFirst({
      where: {
        publicId: capacityPublicId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyCapacityEntity);
  }

  public async existsCapacity(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeyCapacity.count({
      where: {
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  /**
   * Reserve seats against the Journey's operational capacity.
   *
   * This method intentionally uses the ambient Prisma client. When called from
   * a booking confirmation UnitOfWork, the reads and conditional updates
   * participate in that same transaction.
   *
   * Optimistic concurrency is used:
   *
   * 1. Read the current booked seat count.
   * 2. Verify sufficient seats remain.
   * 3. Update only if bookedSeats is still unchanged.
   * 4. Retry if another transaction changed the row concurrently.
   */
  public async reserveCapacitySeats(
    journeyId: JourneyId,
    seats: number,
  ): Promise<void> {
    if (!Number.isInteger(seats) || seats <= 0) {
      throw new Error(
        'The number of seats to reserve must be a positive integer.',
      );
    }

    const maxAttempts = 5;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const capacity = await this.prisma.journeyCapacity.findUnique({
        where: {
          journeyId: journeyId.value,
        },
      });

      if (capacity === null) {
        throw new Error(
          `Journey capacity was not found for Journey ${journeyId.value}.`,
        );
      }

      const availableSeats = capacity.totalSeats - capacity.bookedSeats;

      if (seats > availableSeats) {
        throw new Error(
          `Insufficient Journey capacity. Requested ${seats} seat(s), ` +
            `but only ${availableSeats} seat(s) are available.`,
        );
      }

      const result = await this.prisma.journeyCapacity.updateMany({
        where: {
          journeyId: journeyId.value,
          bookedSeats: capacity.bookedSeats,
        },
        data: {
          bookedSeats: {
            increment: seats,
          },
          updatedAt: new Date(),
        },
      });

      if (result.count === 1) {
        return;
      }
    }

    throw new Error(
      'Journey capacity changed concurrently. Please retry the booking confirmation.',
    );
  }
  /**
   * Release seats previously reserved for a Journey Booking.
   *
   * Uses optimistic concurrency and the ambient Prisma client so the release
   * participates in the caller's UnitOfWork.
   */
  public async releaseCapacitySeats(
    journeyId: JourneyId,
    seats: number,
  ): Promise<void> {
    if (!Number.isInteger(seats) || seats <= 0) {
      throw new Error(
        'The number of seats to release must be a positive integer.',
      );
    }

    const maxAttempts = 5;

    for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
      const capacity = await this.prisma.journeyCapacity.findUnique({
        where: {
          journeyId: journeyId.value,
        },
      });

      if (capacity === null) {
        throw new Error(
          `Journey capacity was not found for Journey ${journeyId.value}.`,
        );
      }

      if (seats > capacity.bookedSeats) {
        throw new Error(
          `Cannot release ${seats} seat(s): only ` +
            `${capacity.bookedSeats} seat(s) are currently booked.`,
        );
      }

      const result = await this.prisma.journeyCapacity.updateMany({
        where: {
          journeyId: journeyId.value,
          bookedSeats: capacity.bookedSeats,
        },
        data: {
          bookedSeats: {
            decrement: seats,
          },
          updatedAt: new Date(),
        },
      });

      if (result.count === 1) {
        return;
      }
    }

    throw new Error(
      'Journey capacity changed concurrently. Please retry the seat release.',
    );
  }
  // ===========================================================================
  // Pricing
  // ===========================================================================

  public async findPricing(
    journeyId: JourneyId,
  ): Promise<JourneyPricingEntity | null> {
    const record = await this.prisma.journeyPricing.findUnique({
      where: {
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(record) as JourneyPricingEntity);
  }

  public async findPricingById(
    journeyId: JourneyId,
    pricingId: JourneyPricingId,
  ): Promise<JourneyPricingEntity | null> {
    const record = await this.prisma.journeyPricing.findFirst({
      where: {
        id: pricingId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(record) as JourneyPricingEntity);
  }

  public async findPricingByPublicId(
    journeyId: JourneyId,
    pricingPublicId: JourneyPricingPublicId,
  ): Promise<JourneyPricingEntity | null> {
    const record = await this.prisma.journeyPricing.findFirst({
      where: {
        publicId: pricingPublicId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(record) as JourneyPricingEntity);
  }

  public async existsPricing(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeyPricing.count({
      where: {
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Preferences
  // ===========================================================================

  public async findPreferences(
    journeyId: JourneyId,
  ): Promise<JourneyPreferencesEntity | null> {
    const record = await this.prisma.journeyPreferences.findUnique({
      where: {
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyPreferencesEntity);
  }

  public async findPreferencesById(
    journeyId: JourneyId,
    preferencesId: JourneyPreferencesId,
  ): Promise<JourneyPreferencesEntity | null> {
    const record = await this.prisma.journeyPreferences.findFirst({
      where: {
        id: preferencesId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyPreferencesEntity);
  }

  public async findPreferencesByPublicId(
    journeyId: JourneyId,
    preferencesPublicId: JourneyPreferencesPublicId,
  ): Promise<JourneyPreferencesEntity | null> {
    const record = await this.prisma.journeyPreferences.findFirst({
      where: {
        publicId: preferencesPublicId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(
          record,
        ) as JourneyPreferencesEntity);
  }

  public async existsPreferences(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeyPreferences.count({
      where: {
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Assets
  // ===========================================================================

  public async findAssetById(
    journeyId: JourneyId,
    assetId: JourneyAssetId,
  ): Promise<JourneyAssetEntity | null> {
    const record = await this.prisma.journeyAsset.findFirst({
      where: {
        id: assetId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(record) as JourneyAssetEntity);
  }

  public async findAssetByPublicId(
    journeyId: JourneyId,
    assetPublicId: JourneyAssetPublicId,
  ): Promise<JourneyAssetEntity | null> {
    const record = await this.prisma.journeyAsset.findFirst({
      where: {
        publicId: assetPublicId.value,
        journeyId: journeyId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(record) as JourneyAssetEntity);
  }

  public async findAssetByReference(
    journeyId: JourneyId,
    assetPublicId: JourneyAssetPublicIdReference,
  ): Promise<JourneyAssetEntity | null> {
    const record = await this.prisma.journeyAsset.findFirst({
      where: {
        journeyId: journeyId.value,
        assetPublicId: assetPublicId.value,
      },
    });

    return record === null
      ? null
      : (JourneyPrismaMapper.toDomainComponent(record) as JourneyAssetEntity);
  }

  public async findAssets(journeyId: JourneyId): Promise<JourneyAssetEntity[]> {
    const records = await this.prisma.journeyAsset.findMany({
      where: {
        journeyId: journeyId.value,
      },
      orderBy: {
        sortOrder: 'asc',
      },
    });

    return records.map(
      (record) =>
        JourneyPrismaMapper.toDomainComponent(record) as JourneyAssetEntity,
    );
  }

  public async existsAsset(
    journeyId: JourneyId,
    assetId: JourneyAssetId,
  ): Promise<boolean> {
    const count = await this.prisma.journeyAsset.count({
      where: {
        id: assetId.value,
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  public async existsAssetByPublicId(
    journeyId: JourneyId,
    assetPublicId: JourneyAssetPublicId,
  ): Promise<boolean> {
    const count = await this.prisma.journeyAsset.count({
      where: {
        publicId: assetPublicId.value,
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  public async existsAssetByReference(
    journeyId: JourneyId,
    assetPublicId: JourneyAssetPublicIdReference,
  ): Promise<boolean> {
    const count = await this.prisma.journeyAsset.count({
      where: {
        journeyId: journeyId.value,
        assetPublicId: assetPublicId.value,
      },
    });

    return count > 0;
  }

  public async existsAssets(journeyId: JourneyId): Promise<boolean> {
    const count = await this.prisma.journeyAsset.count({
      where: {
        journeyId: journeyId.value,
      },
    });

    return count > 0;
  }

  // ===========================================================================
  // Public Journey Discovery
  // ===========================================================================

  /**
   * Find Journeys currently eligible for public marketplace discovery.
   *
   * Public visibility requires BOTH:
   *
   *   1. marketplace-visible lifecycle status;
   *   2. schedule.departureAt > now.
   *
   * Optional discovery filters:
   *
   *   - from
   *   - to
   *   - date
   *   - minPrice
   *   - maxPrice
   *
   * Price semantics:
   *
   *   JourneyPricing.amount is the offered passenger seat price.
   *
   *   minPrice:
   *     amount >= minPrice
   *
   *   maxPrice:
   *     amount <= maxPrice
   *
   * When both are supplied:
   *
   *     minPrice <= amount <= maxPrice
   *
   * Currency is persisted with the JourneyPricing record and is not changed
   * by discovery filtering. The marketplace contract currently uses KES.
   *
   * A Journey does NOT need to be transitioned to EXPIRED in order to become
   * hidden from public discovery.
   */
  public async findPublicJourneys(
    filters: PublicJourneyDiscoveryFilters,
  ): Promise<JourneyEntity[]> {
    const corridorFilter: Prisma.JourneyCorridorWhereInput = {};

    // -------------------------------------------------------------------------
    // Origin filter
    // -------------------------------------------------------------------------

    const from = filters.from?.trim();

    if (from !== undefined && from.length > 0) {
      corridorFilter.originName = {
        contains: from,
        mode: 'insensitive',
      };
    }

    // -------------------------------------------------------------------------
    // Destination filter
    // -------------------------------------------------------------------------

    const to = filters.to?.trim();

    if (to !== undefined && to.length > 0) {
      corridorFilter.destinationName = {
        contains: to,
        mode: 'insensitive',
      };
    }

    // -------------------------------------------------------------------------
    // Public visibility boundary
    // -------------------------------------------------------------------------

    const now = new Date();

    const where: Prisma.JourneyWhereInput = {
      status: {
        in: this.publicMarketplaceStatuses,
      },

      schedule: {
        is: {
          departureAt: {
            gt: now,
          },
        },
      },
    };

    // -------------------------------------------------------------------------
    // Optional corridor filter
    // -------------------------------------------------------------------------

    if (Object.keys(corridorFilter).length > 0) {
      where.corridor = {
        is: corridorFilter,
      };
    }

    // -------------------------------------------------------------------------
    // Optional departure-date filter
    // -------------------------------------------------------------------------

    const date = filters.date?.trim();

    if (date !== undefined && date.length > 0) {
      const departureFrom = new Date(`${date}T00:00:00.000Z`);

      if (!Number.isNaN(departureFrom.getTime())) {
        const departureTo = new Date(departureFrom);

        departureTo.setUTCDate(departureTo.getUTCDate() + 1);

        where.schedule = {
          is: {
            departureAt: {
              gt: now,
              gte: departureFrom,
              lt: departureTo,
            },
          },
        };
      }
    }

    // -------------------------------------------------------------------------
    // Optional price-range filter
    // -------------------------------------------------------------------------

    const minPrice = filters.minPrice;
    const maxPrice = filters.maxPrice;

    if (minPrice !== undefined || maxPrice !== undefined) {
      const amountFilter = {
        ...(minPrice !== undefined ? { gte: minPrice } : {}),
        ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
      };

      where.pricing = {
        is: {
          amount: amountFilter,
        },
      };
    }

    // -------------------------------------------------------------------------
    // Public marketplace collection
    // -------------------------------------------------------------------------

    const records = await this.prisma.journey.findMany({
      where,

      include: this.include,

      orderBy: {
        schedule: {
          departureAt: 'asc',
        },
      },
    });

    return records.map((record) => JourneyPrismaMapper.toDomain(record));
  }

  /**
   * Find PUBLISHED Journeys matching a route and departure-date window.
   *
   * Because this method can participate in public discovery, it also enforces
   * departureAt > now.
   *
   * The Journey therefore has to satisfy all of:
   *
   *   - status = PUBLISHED;
   *   - matching origin;
   *   - matching destination;
   *   - departureAt within the requested window;
   *   - departureAt > now.
   */
  public async findPublishedJourneysByRouteAndDate(
    origin: string,
    destination: string,
    departureFrom: Date,
    departureTo: Date,
  ): Promise<JourneyEntity[]> {
    const now = new Date();

    const records = await this.prisma.journey.findMany({
      where: {
        status: this.toPrismaJourneyStatus('PUBLISHED'),

        corridor: {
          is: {
            originName: {
              equals: origin,
              mode: 'insensitive',
            },

            destinationName: {
              equals: destination,
              mode: 'insensitive',
            },
          },
        },

        schedule: {
          is: {
            departureAt: {
              gt: now,
              gte: departureFrom,
              lt: departureTo,
            },
          },
        },
      },

      include: this.include,

      orderBy: {
        schedule: {
          departureAt: 'asc',
        },
      },
    });

    return records.map((record) => JourneyPrismaMapper.toDomain(record));
  }

  // ===========================================================================
  // Aggregate Reconstruction
  // ===========================================================================
  //
  // Prisma has already loaded the complete Journey aggregate graph through
  // `this.include`.
  //
  // IMPORTANT:
  //
  // `JourneyAggregate.create()` only reconstructs the root JourneyEntity.
  // It does NOT attach persisted child entities.
  //
  // Therefore using `create()` here silently discards:
  //
  //   - corridor
  //   - waypoints
  //   - schedule
  //   - vehicle
  //   - capacity
  //   - pricing
  //   - preferences
  //   - assets
  //
  // Rehydration must restore the complete aggregate graph.
  //
  // ===========================================================================

  private toAggregate(record: JourneyWithComponents): JourneyAggregate {
    const journey = JourneyPrismaMapper.toDomain(record);

    // -------------------------------------------------------------------------
    // Corridor
    // -------------------------------------------------------------------------

    let corridor: JourneyCorridorEntity | undefined;

    if (record.corridor !== undefined && record.corridor !== null) {
      corridor = JourneyPrismaMapper.toDomainComponent(
        record.corridor,
      ) as JourneyCorridorEntity;
    }

    // -------------------------------------------------------------------------
    // Waypoints
    // -------------------------------------------------------------------------

    const waypoints: JourneyWaypointEntity[] =
      record.corridor?.waypoints?.map(
        (waypoint) =>
          JourneyPrismaMapper.toDomainComponent(
            waypoint,
          ) as JourneyWaypointEntity,
      ) ?? [];

    // -------------------------------------------------------------------------
    // Schedule
    // -------------------------------------------------------------------------

    let schedule: JourneyScheduleEntity | undefined;

    if (record.schedule !== undefined && record.schedule !== null) {
      schedule = JourneyPrismaMapper.toDomainComponent(
        record.schedule,
      ) as JourneyScheduleEntity;
    }

    // -------------------------------------------------------------------------
    // Vehicle
    // -------------------------------------------------------------------------

    let vehicle: JourneyVehicleEntity | undefined;

    if (record.vehicle !== undefined && record.vehicle !== null) {
      vehicle = JourneyPrismaMapper.toDomainComponent(
        record.vehicle,
      ) as JourneyVehicleEntity;
    }

    // -------------------------------------------------------------------------
    // Capacity
    // -------------------------------------------------------------------------

    let capacity: JourneyCapacityEntity | undefined;

    if (record.capacity !== undefined && record.capacity !== null) {
      capacity = JourneyPrismaMapper.toDomainComponent(
        record.capacity,
      ) as JourneyCapacityEntity;
    }

    // -------------------------------------------------------------------------
    // Pricing
    // -------------------------------------------------------------------------

    let pricing: JourneyPricingEntity | undefined;

    if (record.pricing !== undefined && record.pricing !== null) {
      pricing = JourneyPrismaMapper.toDomainComponent(
        record.pricing,
      ) as JourneyPricingEntity;
    }

    // -------------------------------------------------------------------------
    // Preferences
    // -------------------------------------------------------------------------

    let preferences: JourneyPreferencesEntity | undefined;

    if (record.preferences !== undefined && record.preferences !== null) {
      preferences = JourneyPrismaMapper.toDomainComponent(
        record.preferences,
      ) as JourneyPreferencesEntity;
    }

    // -------------------------------------------------------------------------
    // Assets
    // -------------------------------------------------------------------------

    const assets: JourneyAssetEntity[] =
      record.assets?.map(
        (asset) =>
          JourneyPrismaMapper.toDomainComponent(asset) as JourneyAssetEntity,
      ) ?? [];

    // -------------------------------------------------------------------------
    // Complete aggregate rehydration
    // -------------------------------------------------------------------------

    return JourneyAggregate.rehydrate(
      journey,
      corridor,
      schedule,
      vehicle,
      capacity,
      pricing,
      preferences,
      waypoints,
      assets,
    );
  }
}
