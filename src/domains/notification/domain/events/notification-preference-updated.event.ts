// -----------------------------------------------------------------------------
// Notification Domain — Notification Preference Updated Event
// -----------------------------------------------------------------------------
//
// Domain event emitted when a NotificationPreferenceEntity is updated.
//
// Aggregate:
// NotificationPreferenceAggregate
// └── NotificationPreferenceEntity
//
// The complete preference state is included in the event payload so consumers
// do not need to reconstruct the aggregate from individual change events.
//
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

import { NotificationDomainEvent } from './notification-domain.event';

// =============================================================================
// Event
// =============================================================================

/**
 * Raised when a NotificationPreferenceAggregate is updated.
 *
 * The complete preference state is included in the event payload.
 * Original event metadata is preserved during reconstruction.
 */
export class NotificationPreferenceUpdatedEvent extends NotificationDomainEvent {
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
    updatedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      preferenceId,
      'NotificationPreference',
      'NotificationPreferenceUpdated',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.updatedAt = new Date(updatedAt.getTime());

    Object.freeze(this);
  }

  public readonly updatedAt: Date;

  /**
   * Reconstructs the event from persisted metadata and payload.
   * Original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): NotificationPreferenceUpdatedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'NotificationPreferenceUpdatedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'NotificationPreference') {
      throw new Error(
        'NotificationPreferenceUpdatedEvent requires aggregate type NotificationPreference.',
      );
    }

    if (metadata.eventName !== 'NotificationPreferenceUpdated') {
      throw new Error(
        'NotificationPreferenceUpdatedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'NotificationPreferenceUpdatedEvent requires a valid aggregate ID.',
      );
    }

    if (
      typeof metadata.eventVersion !== 'number' ||
      !Number.isInteger(metadata.eventVersion) ||
      metadata.eventVersion < 1
    ) {
      throw new Error(
        'NotificationPreferenceUpdatedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'NotificationPreferenceUpdatedEvent requires a valid payload.',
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

    const updatedAt = payload.updatedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error(
        'NotificationPreferenceUpdatedEvent payload requires publicId.',
      );
    }

    if (
      typeof memberPublicId !== 'string' ||
      memberPublicId.trim().length === 0
    ) {
      throw new Error(
        'NotificationPreferenceUpdatedEvent payload requires memberPublicId.',
      );
    }

    for (const [field, value] of Object.entries(booleanFields)) {
      if (typeof value !== 'boolean') {
        throw new Error(
          `NotificationPreferenceUpdatedEvent payload requires a valid ${field} boolean.`,
        );
      }
    }

    const restoredUpdatedAt =
      updatedAt instanceof Date
        ? new Date(updatedAt.getTime())
        : typeof updatedAt === 'string' || typeof updatedAt === 'number'
          ? new Date(updatedAt)
          : null;

    if (!restoredUpdatedAt || Number.isNaN(restoredUpdatedAt.getTime())) {
      throw new Error(
        'NotificationPreferenceUpdatedEvent payload requires a valid updatedAt date.',
      );
    }

    return new NotificationPreferenceUpdatedEvent(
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
      restoredUpdatedAt,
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
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
