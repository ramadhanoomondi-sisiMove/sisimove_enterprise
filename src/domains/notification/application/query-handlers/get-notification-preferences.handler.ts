// -----------------------------------------------------------------------------
// Notification Preference — Get Notification Preferences Query Handler
// -----------------------------------------------------------------------------
//
// Application handler for retrieving all Notification Preference aggregates.
//
// Aggregate:
//
// NotificationPreferenceAggregate
// └── NotificationPreferenceEntity
//
// Responsibilities:
//
// - receive the GetNotificationPreferencesQuery;
// - retrieve all Notification Preference aggregates through the repository;
// - return the retrieved aggregates.
//
// This handler does NOT:
//
// - modify Notification Preference aggregates;
// - modify NotificationPreferenceEntity;
// - load Identity;
// - validate member existence;
// - access Prisma;
// - access infrastructure directly;
// - perform authorization;
// - translate errors into HTTP exceptions;
// - publish domain events;
// - send notifications;
// - deliver notifications.
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// NestJS
// -----------------------------------------------------------------------------

import { Inject, Injectable } from '@nestjs/common';

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { QueryHandler } from '../../../../foundation/kernel/application/query-handler';

// -----------------------------------------------------------------------------
// Query
// -----------------------------------------------------------------------------

import { GetNotificationPreferencesQuery } from '../queries/get-notification-preferences.query';

// -----------------------------------------------------------------------------
// Notification Preference — Aggregate
// -----------------------------------------------------------------------------

import type { NotificationPreferenceAggregate } from '../../domain/aggregates/notification-preference.aggregate';

// -----------------------------------------------------------------------------
// Notification Preference — Repository
// -----------------------------------------------------------------------------

import type { NotificationPreferenceRepository } from '../../domain/repositories/notification-preference.repository';

// -----------------------------------------------------------------------------
// Notification — Tokens
// -----------------------------------------------------------------------------

import { NOTIFICATION_TOKENS } from '../notification.tokens';

// =============================================================================
// Handler
// =============================================================================

@Injectable()
export class GetNotificationPreferencesHandler implements QueryHandler<
  GetNotificationPreferencesQuery,
  NotificationPreferenceAggregate[]
> {
  public constructor(
    @Inject(NOTIFICATION_TOKENS.REPOSITORIES.NOTIFICATION_PREFERENCE)
    private readonly notificationPreferenceRepository: NotificationPreferenceRepository,
  ) {}

  // ===========================================================================
  // Execute
  // ===========================================================================

  public async execute(
    query: GetNotificationPreferencesQuery,
  ): Promise<NotificationPreferenceAggregate[]> {
    // -------------------------------------------------------------------------
    // Consume Query
    // -------------------------------------------------------------------------
    //
    // The query carries no filtering criteria. It represents a request to
    // retrieve every Notification Preference aggregate.
    //

    void query;

    // -------------------------------------------------------------------------
    // Retrieve All Aggregates
    // -------------------------------------------------------------------------

    const aggregates = await this.notificationPreferenceRepository.findAll();

    // -------------------------------------------------------------------------
    // Return Aggregates
    // -------------------------------------------------------------------------

    return aggregates;
  }
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default GetNotificationPreferencesHandler;
