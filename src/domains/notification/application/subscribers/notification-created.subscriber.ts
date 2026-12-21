import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import { EventBus } from '../../../../infrastructure/events/event-bus';

import type { IdempotencyStore } from '../../../../foundation/events';

import { NOTIFICATION_TOKENS } from '../notification.tokens';

import type { NotificationOrchestrator } from '../services/notification-orchestrator.interface';

import { NotificationCreatedEvent } from '../../domain/events';

// =============================================================================
// Constants
// =============================================================================

const CONSUMER_NAME = 'NotificationCreatedSubscriber';

const CLAIM_LEASE_DURATION_MS = 120_000;

// =============================================================================
// Subscriber
// =============================================================================

@Injectable()
export class NotificationCreatedSubscriber implements OnModuleInit {
  // ===========================================================================
  // Constructor
  // ===========================================================================

  public constructor(
    private readonly eventBus: EventBus,

    @Inject(NOTIFICATION_TOKENS.APPLICATION_SERVICES.NOTIFICATION_ORCHESTRATOR)
    private readonly notificationOrchestrator: NotificationOrchestrator,

    @Inject('IdempotencyStore')
    private readonly idempotencyStore: IdempotencyStore,
  ) {}

  // ===========================================================================
  // Register Subscriber
  // ===========================================================================

  public onModuleInit(): void {
    this.eventBus.subscribe<NotificationCreatedEvent>(
      'NotificationCreated',
      async (event) => this.handle(event),
    );
  }

  // ===========================================================================
  // Handle Event
  // ===========================================================================

  private async handle(event: NotificationCreatedEvent): Promise<void> {
    const eventId = event.metadata.eventId;

    // -------------------------------------------------------------------------
    // 1. Check whether the event has already been processed
    // -------------------------------------------------------------------------

    if (await this.idempotencyStore.exists(CONSUMER_NAME, eventId)) {
      return;
    }

    // -------------------------------------------------------------------------
    // 2. Acquire an exclusive processing claim
    // -------------------------------------------------------------------------

    const claimToken = await this.idempotencyStore.acquireClaim(
      CONSUMER_NAME,
      eventId,
      CLAIM_LEASE_DURATION_MS,
    );

    if (claimToken === null) {
      // acquireClaim() returns null when either:
      // - the event has already been processed; or
      // - another worker owns an unexpired claim.
      //
      // Check again to distinguish successful prior processing from
      // concurrent processing.
      //
      // If another worker owns the claim, throw so the OutboxDispatcher
      // retries this event instead of marking it as successfully published.

      const alreadyProcessed = await this.idempotencyStore.exists(
        CONSUMER_NAME,
        eventId,
      );

      if (alreadyProcessed) {
        return;
      }

      throw new Error(
        `Event "${eventId}" is currently being processed by another worker.`,
      );
    }

    // -------------------------------------------------------------------------
    // 3. Process notification creation
    // -------------------------------------------------------------------------

    await this.notificationOrchestrator.process(event);

    // -------------------------------------------------------------------------
    // 4. Mark event processed
    // -------------------------------------------------------------------------

    await this.idempotencyStore.markProcessed(
      CONSUMER_NAME,
      eventId,
      claimToken,
    );
  }
}

// =============================================================================
// Default Export
// =============================================================================

export default NotificationCreatedSubscriber;
