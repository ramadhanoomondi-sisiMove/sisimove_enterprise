// -----------------------------------------------------------------------------
// Notification Domain — Notification Preference Created Event
// -----------------------------------------------------------------------------
//
// Domain event emitted when a NotificationPreferenceAggregate is created.
//
// Aggregate:
// NotificationPreferenceAggregate
// └── NotificationPreferenceEntity
//
// Cross-domain reference:
// - memberPublicId references an Identity member.
// - Notification does not own the Identity entity.
//
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { NotificationDomainEvent } from './notification-domain.event';

// =============================================================================
// Event
// =============================================================================

/**
 * Raised when a NotificationPreferenceAggregate is created.
 *
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationPreferenceCreatedEvent extends NotificationDomainEvent {
  public constructor(
    preferenceId: string,
    public readonly publicId: string,
    public readonly memberPublicId: string,
    public readonly journeyEnabled: boolean,
    public readonly bookingEnabled: boolean,
    public readonly paymentEnabled: boolean,
    public readonly walletEnabled: boolean,
    public readonly trustEnabled: boolean,
    public readonly verificationEnabled: boolean,
    public readonly messageEnabled: boolean,
    public readonly supportEnabled: boolean,
    public readonly systemEnabled: boolean,
    public readonly securityEnabled: boolean,
    public readonly operationsEnabled: boolean,
    createdAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      preferenceId,
      'NotificationPreference',
      'NotificationPreferenceCreated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.createdAt = new Date(createdAt.getTime());

    Object.freeze(this);
  }

  public readonly createdAt: Date;

  /**
   * Reconstructs the event from persisted metadata and payload.
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationPreferenceCreatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationPreferenceCreatedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'NotificationPreference') {
      throw new Error(
        'NotificationPreferenceCreatedEvent requires aggregate type NotificationPreference.',
      );
    }

    if (metadata.eventName !== 'NotificationPreferenceCreated') {
      throw new Error(
        'NotificationPreferenceCreatedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationPreferenceCreatedEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationPreferenceCreatedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationPreferenceCreatedEvent requires a valid payload.',
      );
    }

    const publicId = payload.publicId;
    const memberPublicId = payload.memberPublicId;

    const booleanFields = {
      journeyEnabled: payload.journeyEnabled,
      bookingEnabled: payload.bookingEnabled,
      paymentEnabled: payload.paymentEnabled,
      walletEnabled: payload.walletEnabled,
      trustEnabled: payload.trustEnabled,
      verificationEnabled: payload.verificationEnabled,
      messageEnabled: payload.messageEnabled,
      supportEnabled: payload.supportEnabled,
      systemEnabled: payload.systemEnabled,
      securityEnabled: payload.securityEnabled,
      operationsEnabled: payload.operationsEnabled,
    };

    const createdAt = payload.createdAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error(
        'NotificationPreferenceCreatedEvent payload requires publicId.',
      );
    }

    if (
      typeof memberPublicId !== 'string' ||
      memberPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationPreferenceCreatedEvent payload requires memberPublicId.',
      );
    }

    for (const [field, value] of Object.entries(booleanFields)) {
      if (typeof value !== 'boolean') {
        throw new Error(
          `NotificationPreferenceCreatedEvent payload requires a valid ${field} boolean.`,
        );
      }
    }

    const restoredCreatedAt =
      createdAt instanceof Date
        ? new Date(createdAt.getTime())
        : typeof createdAt === 'string' || typeof createdAt === 'number'
          ? new Date(createdAt)
          : null;

    if (!restoredCreatedAt || Number.isNaN(restoredCreatedAt.getTime())) {
      throw new Error(
        'NotificationPreferenceCreatedEvent payload requires a valid createdAt date.',
      );
    }

    return new NotificationPreferenceCreatedEvent(
      metadata.aggregateId,
      publicId,
      memberPublicId,
      booleanFields.journeyEnabled as boolean,
      booleanFields.bookingEnabled as boolean,
      booleanFields.paymentEnabled as boolean,
      booleanFields.walletEnabled as boolean,
      booleanFields.trustEnabled as boolean,
      booleanFields.verificationEnabled as boolean,
      booleanFields.messageEnabled as boolean,
      booleanFields.supportEnabled as boolean,
      booleanFields.systemEnabled as boolean,
      booleanFields.securityEnabled as boolean,
      booleanFields.operationsEnabled as boolean,
      restoredCreatedAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  /**
   * Builds the event-specific payload.
   * Preference aggregate identity remains in DomainEvent.metadata.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      memberPublicId: this.memberPublicId,
      journeyEnabled: this.journeyEnabled,
      bookingEnabled: this.bookingEnabled,
      paymentEnabled: this.paymentEnabled,
      walletEnabled: this.walletEnabled,
      trustEnabled: this.trustEnabled,
      verificationEnabled: this.verificationEnabled,
      messageEnabled: this.messageEnabled,
      supportEnabled: this.supportEnabled,
      systemEnabled: this.systemEnabled,
      securityEnabled: this.securityEnabled,
      operationsEnabled: this.operationsEnabled,
      createdAt: this.createdAt.toISOString(),
    };
  }
}
