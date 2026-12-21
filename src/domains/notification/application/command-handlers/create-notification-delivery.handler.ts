// -----------------------------------------------------------------------------
// Notification — Create Notification Delivery Command Handler
// -----------------------------------------------------------------------------
//
// Application command handler for creating a Notification Delivery.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// NotificationDeliveryEntity is a child entity of NotificationAggregate and
// must therefore be created through the owning Notification aggregate.
//
// Responsibilities:
//
// - execute delivery creation within a Unit of Work;
// - retrieve the owning Notification aggregate;
// - verify that a delivery for the channel does not already exist;
// - create the NotificationDeliveryEntity;
// - add the delivery to the Notification aggregate;
// - record the delivery-created domain event through the aggregate;
// - persist the complete Notification aggregate;
// - publish recorded domain events through the transactional outbox;
// - return the updated Notification aggregate.
//
// This handler does NOT:
//
// - access Prisma directly;
// - perform persistence mapping;
// - create an independent NotificationDelivery aggregate;
// - validate Identity existence;
// - validate recipient Identity state;
// - authorize the caller;
// - implement delivery ownership rules;
// - implement Notification lifecycle rules;
// - send the delivery;
// - communicate with Email, SMS or Push providers.
//
// NotificationAggregate owns delivery creation and delivery invariants.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Unit of Work
// -----------------------------------------------------------------------------

import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

// -----------------------------------------------------------------------------
// Foundation — Events
// -----------------------------------------------------------------------------

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';

import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

// -----------------------------------------------------------------------------
// Foundation — Command Handler
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Notification
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// -----------------------------------------------------------------------------
// Command
// -----------------------------------------------------------------------------

import type { CreateNotificationDeliveryCommand } from '../commands/create-notification-delivery.command';

// -----------------------------------------------------------------------------
// Domain — Aggregate
// -----------------------------------------------------------------------------

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Domain — Entity
// -----------------------------------------------------------------------------

import { NotificationDeliveryEntity } from '../../domain/entities/notification-delivery.entity';

// -----------------------------------------------------------------------------
// Domain — Repository
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

// -----------------------------------------------------------------------------
// Domain — Exceptions
// -----------------------------------------------------------------------------

import { NotificationException } from '../../domain/exceptions/notification.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class CreateNotificationDeliveryHandler implements CommandHandler<
  CreateNotificationDeliveryCommand,
  NotificationAggregate
> {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION)
    private readonly notificationRepository: NotificationRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    command: CreateNotificationDeliveryCommand,
  ): Promise<NotificationAggregate> {
    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 1. Load the owning Notification aggregate
      // -----------------------------------------------------------------------

      const aggregate = await this.notificationRepository.findByPublicId(
        command.notificationPublicId,
      );

      // -----------------------------------------------------------------------
      // 2. Verify Notification existence
      // -----------------------------------------------------------------------

      if (aggregate === null) {
        throw new NotificationException(
          `Notification '${command.notificationPublicId.value}' was not found.`,
        );
      }

      // -----------------------------------------------------------------------
      // 3. Check for an existing delivery on the requested channel
      // -----------------------------------------------------------------------
      //
      // This protects against duplicate delivery creation when an event is
      // retried after a previous successful delivery-creation operation.
      //
      // The database uniqueness constraint on (notificationId, channel)
      // remains the final protection against concurrent duplicate creation.
      //
      // -----------------------------------------------------------------------

      const existingDelivery = aggregate.deliveries.some(
        (delivery) => delivery.channel.value === command.channel.value,
      );

      if (existingDelivery) {
        return aggregate;
      }

      // -----------------------------------------------------------------------
      // 4. Create Notification Delivery entity
      // -----------------------------------------------------------------------
      //
      // The delivery is created with the internal Notification aggregate
      // identity.
      //
      // NotificationDeliveryEntity.notificationId is an internal domain
      // relationship and therefore uses NotificationAggregate.id.
      //
      // -----------------------------------------------------------------------

      const delivery = NotificationDeliveryEntity.create(
        aggregate.id,
        command.channel,
        command.createdAt,
      );

      // -----------------------------------------------------------------------
      // 5. Add delivery through Notification aggregate
      // -----------------------------------------------------------------------
      //
      // The aggregate owns:
      //
      // - Notification lifecycle validation;
      // - delivery ownership validation;
      // - delivery internal identity uniqueness;
      // - delivery channel uniqueness;
      // - delivery pending-state validation;
      // - NotificationDeliveryCreatedEvent creation.
      //
      // The handler must not push directly into aggregate.deliveries.
      //
      // -----------------------------------------------------------------------

      aggregate.addDelivery(
        delivery,
        command.correlationId,
        command.causationId,
      );

      // -----------------------------------------------------------------------
      // 6. Persist complete Notification aggregate
      // -----------------------------------------------------------------------
      //
      // NotificationDeliveryEntity is persisted as part of the Notification
      // aggregate boundary.
      //
      // The repository applies optimistic concurrency protection to the
      // aggregate root before persisting its delivery children.
      //
      // -----------------------------------------------------------------------

      await this.notificationRepository.save(aggregate);

      // -----------------------------------------------------------------------
      // 7. Retrieve recorded domain events
      // -----------------------------------------------------------------------
      //
      // Domain events are recorded by NotificationAggregate.
      //
      // The application handler retrieves them after successful persistence.
      //
      // -----------------------------------------------------------------------

      const domainEvents = aggregate.pullDomainEvents();

      // -----------------------------------------------------------------------
      // 8. Persist domain events through the transactional outbox
      // -----------------------------------------------------------------------
      //
      // EventPublisher persists the events through the EventStore.
      //
      // Because this operation is inside the Unit of Work, the Notification
      // aggregate changes and their outbox messages participate in the same
      // database transaction.
      //
      // Events are dispatched asynchronously by the OutboxDispatcher.
      //
      // -----------------------------------------------------------------------

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }

      // -----------------------------------------------------------------------
      // 9. Return updated aggregate
      // -----------------------------------------------------------------------

      return aggregate;
    });
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default CreateNotificationDeliveryHandler;
