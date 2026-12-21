// -----------------------------------------------------------------------------
// Notification — Create Notification Command Handler
// -----------------------------------------------------------------------------
//
// Application command handler for creating a Notification aggregate.
//
// Diagnostic logging has been added to trace the complete creation lifecycle.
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
// Notification — Application
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// -----------------------------------------------------------------------------
// Notification — Command
// -----------------------------------------------------------------------------

import type { CreateNotificationCommand } from '../commands/create-notification.command';

// -----------------------------------------------------------------------------
// Notification — Domain Aggregate
// -----------------------------------------------------------------------------

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';

// -----------------------------------------------------------------------------
// Notification — Domain Entity
// -----------------------------------------------------------------------------

import { NotificationEntity } from '../../domain/entities/notification.entity';

// -----------------------------------------------------------------------------
// Notification — Domain Repository
// -----------------------------------------------------------------------------

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

// =============================================================================
// Constants
// =============================================================================

const LOG_PREFIX = '[CreateNotificationHandler]';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class CreateNotificationHandler implements CommandHandler<
  CreateNotificationCommand,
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
    command: CreateNotificationCommand,
  ): Promise<NotificationAggregate> {
    console.info(`${LOG_PREFIX} Command execution started.`);

    try {
      // -----------------------------------------------------------------------
      // 1. Validate Command
      // -----------------------------------------------------------------------

      if (command === undefined || command === null) {
        throw new Error('Create Notification command is required.');
      }

      console.info(`${LOG_PREFIX} Command received.`, {
        recipientPublicId: command.recipientPublicId.value,
        type: command.type.value,
        correlationId: command.correlationId,
        causationId: command.causationId,
        hasIdempotencyKey:
          typeof command.idempotencyKey === 'string' &&
          command.idempotencyKey.trim().length > 0,
      });

      // -----------------------------------------------------------------------
      // 2. Establish Unit of Work
      // -----------------------------------------------------------------------

      console.info(`${LOG_PREFIX} Entering UnitOfWork.execute().`);

      const result: NotificationAggregate =
        await this.unitOfWork.execute<NotificationAggregate>(async () => {
          console.info(`${LOG_PREFIX} UnitOfWork callback entered.`);

          // ---------------------------------------------------------------------
          // 3. Normalize Optional Idempotency Key
          // ---------------------------------------------------------------------

          const idempotencyKey =
            typeof command.idempotencyKey === 'string'
              ? command.idempotencyKey.trim() || undefined
              : undefined;

          console.info(`${LOG_PREFIX} Idempotency metadata normalized.`, {
            hasIdempotencyKey: idempotencyKey !== undefined,
          });

          // ---------------------------------------------------------------------
          // 4. Create Notification Entity
          // ---------------------------------------------------------------------

          console.info(`${LOG_PREFIX} Creating NotificationEntity...`);

          const notification = NotificationEntity.create(
            command.recipientPublicId,
            command.type,
            command.priority,
            command.title,
            command.body,
            command.referenceType,
            command.referencePublicId,
            command.eventType,
            command.eventPublicId,
            command.createdAt,
          );

          console.info(`${LOG_PREFIX} NotificationEntity created.`, {
            notificationPublicId: notification.publicId.value,
          });

          // ---------------------------------------------------------------------
          // 5. Create Notification Aggregate
          // ---------------------------------------------------------------------

          console.info(`${LOG_PREFIX} Creating NotificationAggregate...`);

          const aggregate = NotificationAggregate.create(notification);

          console.info(`${LOG_PREFIX} NotificationAggregate created.`);

          // ---------------------------------------------------------------------
          // 6. Record Notification-Created Domain Event
          // ---------------------------------------------------------------------

          console.info(`${LOG_PREFIX} Recording NotificationCreatedEvent...`);

          aggregate.recordCreated(command.correlationId, command.causationId);

          console.info(`${LOG_PREFIX} recordCreated() completed.`);

          // ---------------------------------------------------------------------
          // 7. Persist Notification Aggregate
          // ---------------------------------------------------------------------

          console.info(`${LOG_PREFIX} Persisting Notification aggregate...`, {
            persistenceMode:
              idempotencyKey !== undefined ? 'CREATE_IF_ABSENT' : 'SAVE',
          });

          let persistedAggregate: NotificationAggregate;

          if (idempotencyKey !== undefined) {
            persistedAggregate =
              await this.notificationRepository.createIfAbsent(
                aggregate,
                idempotencyKey,
              );
          } else {
            await this.notificationRepository.save(aggregate);

            persistedAggregate = aggregate;
          }

          console.info(`${LOG_PREFIX} Notification persistence completed.`, {
            notificationPublicId: persistedAggregate.publicId.value,
            status: persistedAggregate.status.value,
          });

          // ---------------------------------------------------------------------
          // 8. Retrieve Recorded Domain Events
          // ---------------------------------------------------------------------

          console.info(`${LOG_PREFIX} Pulling pending domain events...`);

          const domainEvents = persistedAggregate.pullDomainEvents();

          console.info(`${LOG_PREFIX} Domain events retrieved.`, {
            count: domainEvents.length,
            eventTypes: domainEvents.map((event) => event.constructor.name),
          });

          // ---------------------------------------------------------------------
          // 9. Publish Domain Events Through Transactional Outbox
          // ---------------------------------------------------------------------

          if (domainEvents.length > 0) {
            console.info(`${LOG_PREFIX} Publishing domain events...`, {
              notificationPublicId: persistedAggregate.publicId.value,
              count: domainEvents.length,
            });

            await this.eventPublisher.publishAll(domainEvents);

            console.info(
              `${LOG_PREFIX} EventPublisher.publishAll() completed.`,
              {
                notificationPublicId: persistedAggregate.publicId.value,
                count: domainEvents.length,
              },
            );
          } else {
            console.warn(
              `${LOG_PREFIX} No pending domain events found. Event publication skipped.`,
              {
                notificationPublicId: persistedAggregate.publicId.value,
              },
            );
          }

          // ---------------------------------------------------------------------
          // 10. Return Persisted Aggregate
          // ---------------------------------------------------------------------

          console.info(`${LOG_PREFIX} UnitOfWork callback completed.`, {
            notificationPublicId: persistedAggregate.publicId.value,
          });

          return persistedAggregate;
        });

      console.info(
        `${LOG_PREFIX} UnitOfWork.execute() completed successfully.`,
        {
          notificationPublicId: result.publicId.value,
          status: result.status.value,
        },
      );

      console.info(`${LOG_PREFIX} Command execution completed successfully.`);

      return result;
    } catch (error: unknown) {
      console.error(`${LOG_PREFIX} Command execution failed.`, {
        error:
          error instanceof Error
            ? {
                name: error.name,
                message: error.message,
                stack: error.stack,
              }
            : error,
      });

      throw error;
    }
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default CreateNotificationHandler;
