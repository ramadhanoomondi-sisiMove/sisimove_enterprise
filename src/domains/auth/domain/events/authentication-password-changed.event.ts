// -----------------------------------------------------------------------------
// Authentication — Password Changed Domain Event
// -----------------------------------------------------------------------------

// -----------------------------------------------------------------------------
// Foundation
// -----------------------------------------------------------------------------

import type { EventMetadata } from '../../../../foundation/kernel/domain/domain-event';

// -----------------------------------------------------------------------------
// Authentication
// -----------------------------------------------------------------------------

import { AuthenticationDomainEvent } from './authentication-domain.event';

// -----------------------------------------------------------------------------
// Event
// -----------------------------------------------------------------------------

/**
 * Raised when the password associated with an Authentication aggregate
 * is changed.
 *
 * The event records the password lifecycle transition without exposing the
 * password or password hash.
 *
 * Consumers may use this event to invalidate sessions, revoke refresh-token
 * families, clear password-change requirements, or trigger security auditing.
 */
export class AuthenticationPasswordChangedEvent extends AuthenticationDomainEvent {
  // ---------------------------------------------------------------------------
  // Constructor
  // ---------------------------------------------------------------------------

  public constructor(
    authenticationId: string,
    public readonly publicId: string,
    public readonly identityPublicId: string,
    public readonly passwordVersion: number,
    passwordChangedAt: Date,
    correlationId?: string,
    causationId?: string,
    eventVersion = 1,
    eventSchemaVersion = '1.0.0',
    restoredMetadata?: EventMetadata,
  ) {
    super(
      authenticationId,
      'Authentication',
      'AuthenticationPasswordChanged',
      correlationId,
      causationId,
      eventVersion,
      eventSchemaVersion,
      restoredMetadata,
    );

    this.passwordChangedAt = new Date(passwordChangedAt.getTime());

    Object.freeze(this);
  }

  // ---------------------------------------------------------------------------
  // Properties
  // ---------------------------------------------------------------------------

  public readonly passwordChangedAt: Date;

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  /**
   * Reconstructs an AuthenticationPasswordChangedEvent from persisted
   * event metadata and payload.
   *
   * The original event metadata is preserved during reconstruction.
   */
  public static rehydrate(
    metadata: EventMetadata,
    payload: Record<string, unknown>,
  ): AuthenticationPasswordChangedEvent {
    if (!metadata || typeof metadata !== 'object') {
      throw new Error(
        'AuthenticationPasswordChangedEvent rehydration requires metadata.',
      );
    }

    if (metadata.aggregateType !== 'Authentication') {
      throw new Error(
        'AuthenticationPasswordChangedEvent requires aggregate type Authentication.',
      );
    }

    if (metadata.eventName !== 'AuthenticationPasswordChanged') {
      throw new Error(
        'AuthenticationPasswordChangedEvent received an invalid event name.',
      );
    }

    if (
      typeof metadata.aggregateId !== 'string' ||
      metadata.aggregateId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationPasswordChangedEvent requires a valid aggregate ID.',
      );
    }

    if (!Number.isInteger(metadata.eventVersion) || metadata.eventVersion < 1) {
      throw new Error(
        'AuthenticationPasswordChangedEvent requires a valid event version.',
      );
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      throw new Error(
        'AuthenticationPasswordChangedEvent requires a valid payload.',
      );
    }

    const publicId = payload.publicId;
    const identityPublicId = payload.identityPublicId;
    const passwordVersion = payload.passwordVersion;
    const passwordChangedAt = payload.passwordChangedAt;

    if (typeof publicId !== 'string' || publicId.trim().length === 0) {
      throw new Error(
        'AuthenticationPasswordChangedEvent payload requires publicId.',
      );
    }

    if (
      typeof identityPublicId !== 'string' ||
      identityPublicId.trim().length === 0
    ) {
      throw new Error(
        'AuthenticationPasswordChangedEvent payload requires identityPublicId.',
      );
    }

    if (!Number.isInteger(passwordVersion) || (passwordVersion as number) < 1) {
      throw new Error(
        'AuthenticationPasswordChangedEvent payload requires a valid passwordVersion.',
      );
    }

    const restoredPasswordChangedAt =
      passwordChangedAt instanceof Date
        ? new Date(passwordChangedAt.getTime())
        : typeof passwordChangedAt === 'string' ||
            typeof passwordChangedAt === 'number'
          ? new Date(passwordChangedAt)
          : null;

    if (
      !restoredPasswordChangedAt ||
      Number.isNaN(restoredPasswordChangedAt.getTime())
    ) {
      throw new Error(
        'AuthenticationPasswordChangedEvent payload requires a valid passwordChangedAt date.',
      );
    }

    return new AuthenticationPasswordChangedEvent(
      metadata.aggregateId,
      publicId,
      identityPublicId,
      passwordVersion as number,
      restoredPasswordChangedAt,
      metadata.correlationId,
      metadata.causationId,
      metadata.eventVersion,
      metadata.eventSchemaVersion,
      metadata,
    );
  }

  // ---------------------------------------------------------------------------
  // Payload
  // ---------------------------------------------------------------------------

  /**
   * Returns the event-specific payload.
   *
   * Password credentials and password hashes are intentionally excluded.
   * Aggregate identity remains in DomainEvent.metadata and is therefore not
   * duplicated in the event payload.
   */
  protected getPayload(): Record<string, unknown> {
    return {
      ...this.getBasePayload(),
      publicId: this.publicId,
      identityPublicId: this.identityPublicId,
      passwordVersion: this.passwordVersion,
      passwordChangedAt: this.passwordChangedAt.toISOString(),
    };
  }
}
