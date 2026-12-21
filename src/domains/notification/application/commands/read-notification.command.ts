// -----------------------------------------------------------------------------
// Notification — Read Command
// -----------------------------------------------------------------------------
//
// Application command for marking a Notification as READ.
//
// The command expresses the intent to mark a Notification as read.
//
// Responsibilities:
//
// - carry the Notification public identity;
// - carry the authenticated recipient identity when the operation is
//   recipient-scoped;
// - carry correlation/causation metadata;
// - optionally carry the requested read timestamp.
//
// Recipient scope:
//
// - when recipientPublicId is supplied, the application handler must verify
//   that the Notification belongs to that recipient;
// - when recipientPublicId is omitted, the command may be used by an
//   authorized internal or administrative workflow.
//
// This command does NOT:
//
// - load the Notification aggregate;
// - mutate NotificationEntity;
// - validate lifecycle transitions;
// - access repositories;
// - access Prisma;
// - perform ownership verification;
// - publish domain events.
//
// The application handler retrieves the aggregate, verifies recipient
// ownership when a recipient scope is supplied, and delegates the state
// transition to NotificationAggregate.read().
//
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { Command } from '../../../../foundation/kernel/application/command';

// -----------------------------------------------------------------------------
// Notification — Value Objects
// -----------------------------------------------------------------------------

import type { NotificationMemberPublicId } from '../../domain/value-objects/notification-member-public-id.vo';

import type { NotificationPublicId } from '../../domain/value-objects/notification-public-id.vo';

// =============================================================================
// Command
// =============================================================================

export class ReadNotificationCommand implements Command {
  public constructor(
    public readonly notificationPublicId: NotificationPublicId,

    public readonly correlationId: string,

    public readonly readAt: Date | undefined = undefined,

    public readonly causationId?: string,

    public readonly recipientPublicId?: NotificationMemberPublicId,
  ) {}
}

// -----------------------------------------------------------------------------
// Default Export
// -----------------------------------------------------------------------------

export default ReadNotificationCommand;
