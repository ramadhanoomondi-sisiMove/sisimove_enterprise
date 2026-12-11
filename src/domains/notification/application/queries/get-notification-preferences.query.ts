// -----------------------------------------------------------------------------
// Notification — Get Notification Preferences Query
// -----------------------------------------------------------------------------
//
// Application query for retrieving all Notification Preference aggregates.
//
// Aggregate:
//
// NotificationPreferenceAggregate
// └── NotificationPreferenceEntity
//
// Responsibilities:
//
// - identify the request to retrieve all Notification Preferences;
// - carry the request into the application query pipeline.
//
// This query does NOT:
//
// - access repositories;
// - access Prisma;
// - contain business rules;
// - perform authorization;
// - mutate Notification Preference aggregates.
//
// The query handler is responsible for retrieving all aggregates through the
// NotificationPreferenceRepository.
// -----------------------------------------------------------------------------

import type { Query } from '../../../../foundation/kernel/application/query';

export class GetNotificationPreferencesQuery implements Query {}

export default GetNotificationPreferencesQuery;
