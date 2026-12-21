// -----------------------------------------------------------------------------
// Notification — Send Notification Command Handler
// -----------------------------------------------------------------------------
//
// Application command handler for sending a Notification.
//
// Aggregate:
//
// NotificationAggregate
// ├── NotificationEntity
// └── NotificationDeliveryEntity[]
//
// Responsibilities:
//
// - establish the application unit of work;
// - retrieve the Notification aggregate;
// - delegate the Notification lifecycle transition to the aggregate;
// - persist the updated Notification aggregate;
// - collect recorded domain events;
// - publish domain events through the transactional event publisher;
// - return the updated aggregate.
//
// This handler does NOT:
//
// - access Prisma directly;
// - perform persistence mapping;
// - implement Notification lifecycle rules;
// - determine whether a Notification may be sent;
// - send through Email providers;
// - send through SMS providers;
// - send through Push providers;
// - communicate with external notification providers;
// - manipulate NotificationDeliveryEntity directly.
//
// Provider communication belongs to the application/infrastructure delivery
// workflow. NotificationAggregate owns the Notification lifecycle transition.
//
// Persistence and domain event publication participate in the same unit of
// work, preserving transactional consistency between aggregate state and
// recorded domain events.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation — Command Handler
// -----------------------------------------------------------------------------

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

// -----------------------------------------------------------------------------
// Foundation — Unit of Work
// -----------------------------------------------------------------------------

import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';

import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

// -----------------------------------------------------------------------------
// Foundation — Event Publisher
// -----------------------------------------------------------------------------

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';

import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

// -----------------------------------------------------------------------------
// Notification — Tokens
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// -----------------------------------------------------------------------------
// Notification — Command
// -----------------------------------------------------------------------------

import type { SendNotificationCommand } from '../commands/send-notification.command';

// -----------------------------------------------------------------------------
// Notification — Domain Aggregate
// -----------------------------------------------------------------------------

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Notification — Repository
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

// -----------------------------------------------------------------------------
// Notification — Exceptions
// -----------------------------------------------------------------------------

import { NotificationException } from '../../domain/exceptions/notification.exception';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class SendNotificationHandler implements CommandHandler<
  SendNotificationCommand,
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
    command: SendNotificationCommand,
  ): Promise<NotificationAggregate> {
    return this.unitOfWork.execute(async () => {
      // -----------------------------------------------------------------------
      // 1. Load Notification aggregate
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
      // 3. Delegate Notification lifecycle transition
      // -----------------------------------------------------------------------
      //
      // NotificationAggregate owns:
      //
      // - lifecycle validation;
      // - NotificationEntity state transition;
      // - sent timestamp validation;
      // - NotificationSentEvent creation.
      //
      // The handler only supplies application command data.
      //
      // -----------------------------------------------------------------------

      aggregate.send(
        command.correlationId,
        command.causationId,
        command.sentAt,
      );

      // -----------------------------------------------------------------------
      // 4. Persist updated aggregate
      // -----------------------------------------------------------------------

      await this.notificationRepository.save(aggregate);

      // -----------------------------------------------------------------------
      // 5. Collect recorded domain events
      // -----------------------------------------------------------------------
      //
      // The aggregate records domain events during its lifecycle transition.
      // The application handler collects those events for publication.
      //
      // -----------------------------------------------------------------------

      const domainEvents = aggregate.pullDomainEvents();

      // -----------------------------------------------------------------------
      // 6. Publish domain events
      // -----------------------------------------------------------------------
      //
      // EventPublisher persists the events through the transactional
      // event infrastructure using the active UnitOfWork context.
      //
      // -----------------------------------------------------------------------

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }

      // -----------------------------------------------------------------------
      // 7. Return updated aggregate
      // -----------------------------------------------------------------------

      return aggregate;
    });
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default SendNotificationHandler;
