import { Inject, Injectable } from '@nestjs/common';

import type { CommandHandler } from '../../../../foundation/kernel/application/command-handler';

import { UNIT_OF_WORK } from '../../../../foundation/persistence/unit-of-work.token';
import type { UnitOfWork } from '../../../../foundation/persistence/unit-of-work.interface';

import { EVENT_PUBLISHER } from '../../../../foundation/events/event-publisher.token';
import type { EventPublisher } from '../../../../foundation/events/event-publisher.interface';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import type { CreateNotificationCommand } from '../commands/create-notification.command';

import { NotificationAggregate } from '../../domain/aggregates/notification.aggregate';
import { NotificationEntity } from '../../domain/entities/notification.entity';

import type { NotificationRepository } from '../../domain/repositories/notification.repository';

@Injectable()
export class CreateNotificationHandler implements CommandHandler<
  CreateNotificationCommand,
  NotificationAggregate
> {
  public constructor(
    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION)
    private readonly notificationRepository: NotificationRepository,

    @Inject(UNIT_OF_WORK)
    private readonly unitOfWork: UnitOfWork,

    @Inject(EVENT_PUBLISHER)
    private readonly eventPublisher: EventPublisher,
  ) {}

  public async execute(
    command: CreateNotificationCommand,
  ): Promise<NotificationAggregate> {
    if (command === undefined || command === null) {
      throw new Error('Create Notification command is required.');
    }

    return this.unitOfWork.execute<NotificationAggregate>(async () => {
      // Normalize optional idempotency key.
      const idempotencyKey =
        typeof command.idempotencyKey === 'string'
          ? command.idempotencyKey.trim() || undefined
          : undefined;

      // Create Notification entity.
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

      // Create Notification aggregate.
      const aggregate = NotificationAggregate.create(notification);

      // Record Notification-Created domain event.
      aggregate.recordCreated(command.correlationId, command.causationId);

      // Persist Notification aggregate.
      let persistedAggregate: NotificationAggregate;

      if (idempotencyKey !== undefined) {
        persistedAggregate = await this.notificationRepository.createIfAbsent(
          aggregate,
          idempotencyKey,
        );
      } else {
        await this.notificationRepository.save(aggregate);
        persistedAggregate = aggregate;
      }

      // Retrieve and publish pending domain events.
      const domainEvents = persistedAggregate.pullDomainEvents();

      if (domainEvents.length > 0) {
        await this.eventPublisher.publishAll(domainEvents);
      }

      return persistedAggregate;
    });
  }
}

export default CreateNotificationHandler;
