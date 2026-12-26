// -----------------------------------------------------------------------------
// Notification — NestJS Module
// -----------------------------------------------------------------------------
//
// Central NestJS module for the Notification bounded context.
//
// Registered capabilities:
//
// - Notification aggregate;
// - Notification Delivery child entities;
// - Notification Preference aggregate;
// - notification lifecycle;
// - notification delivery lifecycle;
// - notification preference lifecycle;
// - notification queries;
// - notification delivery queries;
// - notification preference queries.
//
// The module wires:
//
// - REST controllers;
// - infrastructure repository providers;
// - application command handlers;
// - internal application operations;
// - application query handlers;
// - application event subscribers;
// - domain event rehydration registry.
//
// Domain behavior remains inside:
//
// - NotificationAggregate;
// - NotificationEntity;
// - NotificationDeliveryEntity;
// - NotificationPreferenceAggregate;
// - NotificationPreferenceEntity.
//
// -----------------------------------------------------------------------------

import { Module } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Infrastructure — Database
// -----------------------------------------------------------------------------

import { PrismaModule } from '../../infrastructure/database/prisma/prisma.module';
import { IdentityModule } from '../identity/identity.module';
import { JourneyBookingModule } from '../journey-booking/journey-booking.module';
// -----------------------------------------------------------------------------
// Infrastructure — Events
// -----------------------------------------------------------------------------

import { EventRehydratorRegistry } from '../../infrastructure/events/event-rehydrator.registry';

// -----------------------------------------------------------------------------
// Presentation — Controllers
// -----------------------------------------------------------------------------

import {
  NotificationsController,
  NotificationPreferencesController,
} from './presentation/rest/controllers';

// -----------------------------------------------------------------------------
// Infrastructure — Dependency Injection
// -----------------------------------------------------------------------------

import { NOTIFICATION_PROVIDERS } from './infrastructure/dependency-injection/notification.providers';

// -----------------------------------------------------------------------------
// Application — Tokens
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from './application/notification.tokens';

// -----------------------------------------------------------------------------
// Domain — Event Registry
// -----------------------------------------------------------------------------

import { NotificationEventRegistry } from './domain/events/registry/notification-event.registry';

// -----------------------------------------------------------------------------
// Application — Subscribers
// -----------------------------------------------------------------------------

import {
  NotificationCreatedSubscriber,
  AuthenticationActivatedSubscriber,
  NewUserRegisteredAdminSubscriber,
  VerificationRequestSubmittedUserSubscriber,
  VerificationRequestSubmittedAdminSubscriber,
  VerificationRequestApprovedUserSubscriber,
  VerificationRequestRejectedUserSubscriber,
  VerificationExpiredUserSubscriber,
  JourneyPublishedAdminSubscriber,
  JourneyPublishedUserSubscriber,
  JourneyCompletedUserSubscriber,
  JourneyCompletedAdminSubscriber,
  JourneyCancelledUserSubscriber,
  JourneyCancelledAdminSubscriber,
  JourneyExpiredAdminSubscriber,
  JourneyExpiredProviderSubscriber,
} from './application/subscribers';

// -----------------------------------------------------------------------------
// Application — Services
// -----------------------------------------------------------------------------

import { NotificationOrchestratorService } from './application/services/notification-orchestrator.service';

// -----------------------------------------------------------------------------
// Application — Internal Command Handler
// -----------------------------------------------------------------------------

import { RecordNotificationDeliveryAttemptHandler } from './application/command-handlers/record-notification-delivery-attempt.handler';

// -----------------------------------------------------------------------------
// Application — Public Command Handlers
// -----------------------------------------------------------------------------

import {
  CancelNotificationDeliveryHandler,
  CancelNotificationHandler,
  CreateNotificationDeliveryHandler,
  CreateNotificationHandler,
  CreateNotificationPreferenceHandler,
  DeliverNotificationDeliveryHandler,
  FailNotificationDeliveryHandler,
  FailNotificationHandler,
  ReadNotificationHandler,
  SendNotificationDeliveryHandler,
  SendNotificationHandler,
  UpdateNotificationPreferenceHandler,
} from './application/command-handlers';

// -----------------------------------------------------------------------------
// Application — Query Handlers
// -----------------------------------------------------------------------------

import {
  GetNotificationDeliveriesByNotificationHandler,
  GetNotificationDeliveriesHandler,
  GetNotificationHandler,
  GetNotificationsByEventHandler,
  GetNotificationsByRecipientHandler,
  GetNotificationsByReferenceHandler,
  GetNotificationsHandler,
  GetNotificationPreferenceByMemberHandler,
  GetNotificationPreferenceHandler,
  GetNotificationPreferencesHandler,
} from './application/query-handlers';

// =============================================================================
// Notification Module
// =============================================================================

@Module({
  // ===========================================================================
  // Imports
  // ===========================================================================

  imports: [PrismaModule, IdentityModule, JourneyBookingModule],

  // ===========================================================================
  // Controllers
  // ===========================================================================

  controllers: [NotificationsController, NotificationPreferencesController],

  // ===========================================================================
  // Providers
  // ===========================================================================

  providers: [
    // =========================================================================
    // Infrastructure
    // =========================================================================

    ...NOTIFICATION_PROVIDERS,

    // =========================================================================
    // Application — Event Subscribers
    // =========================================================================

    NotificationCreatedSubscriber,

    AuthenticationActivatedSubscriber,

    NewUserRegisteredAdminSubscriber,

    VerificationRequestSubmittedUserSubscriber,

    VerificationRequestSubmittedAdminSubscriber,

    VerificationRequestApprovedUserSubscriber,

    VerificationRequestRejectedUserSubscriber,

    VerificationExpiredUserSubscriber,

    JourneyPublishedUserSubscriber,

    JourneyPublishedAdminSubscriber,

    JourneyCompletedUserSubscriber,
    JourneyCompletedAdminSubscriber,
    JourneyCancelledAdminSubscriber,
    JourneyCancelledUserSubscriber,
    JourneyExpiredProviderSubscriber,
    JourneyExpiredAdminSubscriber,

    // =========================================================================
    // Domain Events — Rehydration Registry
    // =========================================================================

    {
      provide: NotificationEventRegistry,
      useFactory: (registry: EventRehydratorRegistry) => {
        const notificationEventRegistry = new NotificationEventRegistry();

        registry.register(notificationEventRegistry);

        return notificationEventRegistry;
      },
      inject: [EventRehydratorRegistry],
    },

    // =========================================================================
    // Notification — Public Command Handlers
    // =========================================================================

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION,
      useClass: CreateNotificationHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.SEND_NOTIFICATION,
      useClass: SendNotificationHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.READ_NOTIFICATION,
      useClass: ReadNotificationHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.FAIL_NOTIFICATION,
      useClass: FailNotificationHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.CANCEL_NOTIFICATION,
      useClass: CancelNotificationHandler,
    },

    // =========================================================================
    // Notification Delivery — Public Command Handlers
    // =========================================================================

    {
      provide:
        NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION_DELIVERY,
      useClass: CreateNotificationDeliveryHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.SEND_NOTIFICATION_DELIVERY,
      useClass: SendNotificationDeliveryHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.COMMAND_HANDLERS.DELIVER_NOTIFICATION_DELIVERY,
      useClass: DeliverNotificationDeliveryHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.COMMAND_HANDLERS.FAIL_NOTIFICATION_DELIVERY,
      useClass: FailNotificationDeliveryHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.COMMAND_HANDLERS.CANCEL_NOTIFICATION_DELIVERY,
      useClass: CancelNotificationDeliveryHandler,
    },

    // =========================================================================
    // Notification Delivery — Internal Application Operations
    // =========================================================================

    RecordNotificationDeliveryAttemptHandler,

    // =========================================================================
    // Notification Preference — Public Command Handlers
    // =========================================================================

    {
      provide:
        NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION_PREFERENCE,
      useClass: CreateNotificationPreferenceHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.COMMAND_HANDLERS.UPDATE_NOTIFICATION_PREFERENCE,
      useClass: UpdateNotificationPreferenceHandler,
    },

    // =========================================================================
    // Notification — Query Handlers
    // =========================================================================

    {
      provide: NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION,
      useClass: GetNotificationHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS,
      useClass: GetNotificationsHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS_BY_RECIPIENT,
      useClass: GetNotificationsByRecipientHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS_BY_REFERENCE,
      useClass: GetNotificationsByReferenceHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS_BY_EVENT,
      useClass: GetNotificationsByEventHandler,
    },

    // =========================================================================
    // Notification Delivery — Query Handlers
    // =========================================================================

    {
      provide: NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_DELIVERIES,
      useClass: GetNotificationDeliveriesHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.QUERY_HANDLERS
          .GET_NOTIFICATION_DELIVERIES_BY_NOTIFICATION,
      useClass: GetNotificationDeliveriesByNotificationHandler,
    },

    // =========================================================================
    // Notification Preference — Query Handlers
    // =========================================================================

    {
      provide: NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_PREFERENCE,
      useClass: GetNotificationPreferenceHandler,
    },

    {
      provide:
        NOTIFICATION_TOKENS.QUERY_HANDLERS
          .GET_NOTIFICATION_PREFERENCE_BY_MEMBER,
      useClass: GetNotificationPreferenceByMemberHandler,
    },

    {
      provide: NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_PREFERENCES,
      useClass: GetNotificationPreferencesHandler,
    },

    // =========================================================================
    // Application Services
    // =========================================================================

    {
      provide:
        NOTIFICATION_TOKENS.APPLICATION_SERVICES.NOTIFICATION_ORCHESTRATOR,
      useClass: NotificationOrchestratorService,
    },
  ],

  // ===========================================================================
  // Exports
  // ===========================================================================

  exports: [
    // =========================================================================
    // Repositories
    // =========================================================================

    NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION,

    NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION_PREFERENCE,

    // =========================================================================
    // Notification — Public Command Handlers
    // =========================================================================

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.SEND_NOTIFICATION,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.READ_NOTIFICATION,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.FAIL_NOTIFICATION,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.CANCEL_NOTIFICATION,

    // =========================================================================
    // Notification Delivery — Public Command Handlers
    // =========================================================================

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION_DELIVERY,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.SEND_NOTIFICATION_DELIVERY,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.DELIVER_NOTIFICATION_DELIVERY,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.FAIL_NOTIFICATION_DELIVERY,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.CANCEL_NOTIFICATION_DELIVERY,

    // =========================================================================
    // Notification Preference — Public Command Handlers
    // =========================================================================

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.CREATE_NOTIFICATION_PREFERENCE,

    NOTIFICATION_TOKENS.COMMAND_HANDLERS.UPDATE_NOTIFICATION_PREFERENCE,

    // =========================================================================
    // Notification — Query Handlers
    // =========================================================================

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION,

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS,

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS_BY_RECIPIENT,

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS_BY_REFERENCE,

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATIONS_BY_EVENT,

    // =========================================================================
    // Notification Delivery — Query Handlers
    // =========================================================================

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_DELIVERIES,

    NOTIFICATION_TOKENS.QUERY_HANDLERS
      .GET_NOTIFICATION_DELIVERIES_BY_NOTIFICATION,

    // =========================================================================
    // Notification Preference — Query Handlers
    // =========================================================================

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_PREFERENCE,

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_PREFERENCE_BY_MEMBER,

    NOTIFICATION_TOKENS.QUERY_HANDLERS.GET_NOTIFICATION_PREFERENCES,
  ],
})
export class NotificationModule {}

// =============================================================================
// Default Export
// =============================================================================

export default NotificationModule;
