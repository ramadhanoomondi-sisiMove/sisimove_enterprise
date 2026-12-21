// -----------------------------------------------------------------------------
// Notification Delivery — Entity
// -----------------------------------------------------------------------------
//
// Child entity owned by NotificationAggregate.
//
// Owns delivery-channel state and retry scheduling metadata. It does not call
// providers, persist itself, or coordinate delivery workers.
//
// Retry policy/backoff is decided by the application layer. A failed provider
// attempt leaves the delivery PENDING while another attempt is permitted.
// FAILED is reserved for exhausted/permanently abandoned delivery.
//
// providerResponse is intentionally NOT part of this domain entity. It is
// provider/infrastructure diagnostic data and should be persisted only after
// sanitization by the infrastructure adapter.
//
// -----------------------------------------------------------------------------

import { Entity } from '../../../../foundation/kernel/domain/entity';
import { UniqueEntityId } from '../../../../foundation/kernel/domain/unique-entity-id';

import { NotificationException } from '../exceptions/notification.exception';
import { NotificationDeliveryInvalidStatusException } from '../exceptions/notification-delivery-invalid-status.exception';

import type { NotificationChannel } from '../value-objects/notification-channel.vo';
import { NotificationDeliveryStatus } from '../value-objects/notification-delivery-status.vo';
import { NotificationDeliveryPublicId } from '../value-objects/notification-delivery-public-id.vo';
import type { NotificationProviderReference } from '../value-objects/notification-provider-reference.vo';

// =============================================================================
// Props
// =============================================================================

export interface NotificationDeliveryProps {
  notificationId: UniqueEntityId;
  channel: NotificationChannel;
  status: NotificationDeliveryStatus;

  /** Stable provider identifier, e.g. "fcm", "sendgrid", or "africas_talking". */
  provider: string | undefined;

  /** Opaque provider reference returned after provider acceptance. */
  providerReference: NotificationProviderReference | undefined;

  /** Number of provider attempts started for this delivery. */
  attempts: number;

  /** Maximum permitted provider attempts. */
  maxAttempts: number;

  /** Earliest time at which another attempt may be started. */
  nextAttemptAt: Date | undefined;

  /** Time at which the most recent provider attempt started. */
  lastAttemptAt: Date | undefined;

  sentAt: Date | undefined;
  deliveredAt: Date | undefined;
  failedAt: Date | undefined;
  cancelledAt: Date | undefined;

  /** Latest human-readable failure detail. */
  failureReason: string | undefined;

  /** Stable machine-readable provider/infrastructure failure code. */
  failureCode: string | undefined;

  createdAt: Date;
  updatedAt: Date;
}

// =============================================================================
// Entity
// =============================================================================

export class NotificationDeliveryEntity extends Entity<
  NotificationDeliveryProps,
  NotificationDeliveryPublicId
> {
  private static readonly DEFAULT_MAX_ATTEMPTS = 5;

  public constructor(
    props: NotificationDeliveryProps,
    id?: UniqueEntityId,
    publicId?: NotificationDeliveryPublicId,
  ) {
    super(props, id, publicId);
    this.validateInvariants();
  }

  // ---------------------------------------------------------------------------
  // Factory
  // ---------------------------------------------------------------------------

  public static create(
    notificationId: UniqueEntityId,
    channel: NotificationChannel,
    createdAt: Date = new Date(),
    maxAttempts: number = NotificationDeliveryEntity.DEFAULT_MAX_ATTEMPTS,
  ): NotificationDeliveryEntity {
    this.ensureNotificationId(notificationId);
    this.ensureChannel(channel);
    this.ensurePositiveInteger(maxAttempts, 'maxAttempts');
    NotificationDeliveryEntity.ensureValidDate(createdAt, 'creation date');

    const timestamp = NotificationDeliveryEntity.cloneDate(createdAt);

    return new NotificationDeliveryEntity(
      {
        notificationId,
        channel,
        status: NotificationDeliveryStatus.pending(),
        provider: undefined,
        providerReference: undefined,
        attempts: 0,
        maxAttempts,
        nextAttemptAt: undefined,
        lastAttemptAt: undefined,
        sentAt: undefined,
        deliveredAt: undefined,
        failedAt: undefined,
        cancelledAt: undefined,
        failureReason: undefined,
        failureCode: undefined,
        createdAt: NotificationDeliveryEntity.cloneDate(timestamp),
        updatedAt: NotificationDeliveryEntity.cloneDate(timestamp),
      },
      new UniqueEntityId(),
      new NotificationDeliveryPublicId(),
    );
  }

  // ---------------------------------------------------------------------------
  // Rehydration
  // ---------------------------------------------------------------------------

  public static rehydrate(
    props: NotificationDeliveryProps,
    id: UniqueEntityId,
    publicId: NotificationDeliveryPublicId,
  ): NotificationDeliveryEntity {
    if (props === undefined) {
      throw new NotificationException(
        'Notification delivery properties are required for rehydration.',
      );
    }
    if (!(id instanceof UniqueEntityId)) {
      throw new NotificationException(
        'Notification delivery internal identity must be valid.',
      );
    }
    if (!(publicId instanceof NotificationDeliveryPublicId)) {
      throw new NotificationException(
        'Notification delivery public identity must be valid.',
      );
    }

    return new NotificationDeliveryEntity(
      {
        ...props,
        provider: props.provider,
        providerReference: props.providerReference,
        nextAttemptAt:
          props.nextAttemptAt === undefined
            ? undefined
            : NotificationDeliveryEntity.cloneDate(props.nextAttemptAt),
        lastAttemptAt:
          props.lastAttemptAt === undefined
            ? undefined
            : NotificationDeliveryEntity.cloneDate(props.lastAttemptAt),
        sentAt:
          props.sentAt === undefined
            ? undefined
            : NotificationDeliveryEntity.cloneDate(props.sentAt),
        deliveredAt:
          props.deliveredAt === undefined
            ? undefined
            : NotificationDeliveryEntity.cloneDate(props.deliveredAt),
        failedAt:
          props.failedAt === undefined
            ? undefined
            : NotificationDeliveryEntity.cloneDate(props.failedAt),
        cancelledAt:
          props.cancelledAt === undefined
            ? undefined
            : NotificationDeliveryEntity.cloneDate(props.cancelledAt),
        failureReason:
          props.failureReason === undefined
            ? undefined
            : NotificationDeliveryEntity.normalizeText(
                props.failureReason,
                'failure reason',
              ),
        failureCode:
          props.failureCode === undefined
            ? undefined
            : NotificationDeliveryEntity.normalizeText(
                props.failureCode,
                'failure code',
              ),
        createdAt: NotificationDeliveryEntity.cloneDate(props.createdAt),
        updatedAt: NotificationDeliveryEntity.cloneDate(props.updatedAt),
      },
      id,
      publicId,
    );
  }

  // ---------------------------------------------------------------------------
  // Identity and ownership
  // ---------------------------------------------------------------------------

  public override get id(): UniqueEntityId {
    return super.id;
  }

  public override get publicId(): NotificationDeliveryPublicId {
    return super.publicId;
  }

  public get notificationId(): UniqueEntityId {
    return this.props.notificationId;
  }

  public belongsToNotification(notificationId: UniqueEntityId): boolean {
    return (
      notificationId instanceof UniqueEntityId &&
      this.props.notificationId.equals(notificationId)
    );
  }

  // ---------------------------------------------------------------------------
  // Channel
  // ---------------------------------------------------------------------------

  public get channel(): NotificationChannel {
    return this.props.channel;
  }

  public isInApp(): boolean {
    return this.props.channel.isInApp();
  }

  public isPush(): boolean {
    return this.props.channel.isPush();
  }

  public isEmail(): boolean {
    return this.props.channel.isEmail();
  }

  public isSms(): boolean {
    return this.props.channel.isSms();
  }

  // ---------------------------------------------------------------------------
  // Status
  // ---------------------------------------------------------------------------

  public get status(): NotificationDeliveryStatus {
    return this.props.status;
  }

  public isPending(): boolean {
    return this.props.status.isPending();
  }

  public isSent(): boolean {
    return this.props.status.isSent();
  }

  public isDelivered(): boolean {
    return this.props.status.isDelivered();
  }

  public isFailed(): boolean {
    return this.props.status.isFailed();
  }

  public isCancelled(): boolean {
    return this.props.status.isCancelled();
  }

  public isTerminal(): boolean {
    return this.isDelivered() || this.isFailed() || this.isCancelled();
  }

  public canStartAttempt(at: Date = new Date()): boolean {
    if (!this.isPending() || this.props.attempts >= this.props.maxAttempts) {
      return false;
    }
    if (this.props.nextAttemptAt === undefined) {
      return true;
    }
    return at.getTime() >= this.props.nextAttemptAt.getTime();
  }

  public canBeSent(): boolean {
    return this.isPending() && this.props.attempts < this.props.maxAttempts;
  }

  public canBeDelivered(): boolean {
    return this.isSent();
  }

  public canBeFailed(): boolean {
    return this.isPending();
  }

  public canBeCancelled(): boolean {
    return this.isPending();
  }

  // ---------------------------------------------------------------------------
  // Provider
  // ---------------------------------------------------------------------------

  public get provider(): string | undefined {
    return this.props.provider;
  }

  public hasProvider(): boolean {
    return this.props.provider !== undefined;
  }

  public assignProvider(provider: string): void {
    this.ensurePending();
    const normalized = NotificationDeliveryEntity.normalizeText(
      provider,
      'provider',
    );
    if (this.props.provider === normalized) return;
    this.props.provider = normalized;
    this.touch();
    this.validateInvariants();
  }

  public get providerReference(): NotificationProviderReference | undefined {
    return this.props.providerReference;
  }

  public hasProviderReference(): boolean {
    return this.props.providerReference !== undefined;
  }

  public assignProviderReference(
    providerReference: NotificationProviderReference,
  ): void {
    this.ensurePending();
    if (providerReference === undefined) {
      throw new NotificationException(
        'Notification delivery provider reference is required.',
      );
    }
    if (this.props.providerReference?.equals(providerReference) === true)
      return;
    this.props.providerReference = providerReference;
    this.touch();
    this.validateInvariants();
  }

  // ---------------------------------------------------------------------------
  // Retry tracking
  // ---------------------------------------------------------------------------

  public get attempts(): number {
    return this.props.attempts;
  }

  public get maxAttempts(): number {
    return this.props.maxAttempts;
  }

  public get remainingAttempts(): number {
    return Math.max(0, this.props.maxAttempts - this.props.attempts);
  }

  public hasAttemptsRemaining(): boolean {
    return this.remainingAttempts > 0;
  }

  public get nextAttemptAt(): Date | undefined {
    return NotificationDeliveryEntity.cloneOptionalDate(
      this.props.nextAttemptAt,
    );
  }

  public get lastAttemptAt(): Date | undefined {
    return NotificationDeliveryEntity.cloneOptionalDate(
      this.props.lastAttemptAt,
    );
  }

  /**
   * Records the start of one provider attempt. Call this before invoking the
   * provider, within the application workflow's persisted state transition.
   */
  public recordAttempt(attemptedAt: Date = new Date()): void {
    this.ensurePending();
    NotificationDeliveryEntity.ensureValidDate(attemptedAt, 'attempt date');

    if (!this.canStartAttempt(attemptedAt)) {
      throw new NotificationDeliveryInvalidStatusException(
        'A notification delivery attempt cannot start before its retry time or after the attempt limit.',
      );
    }
    if (attemptedAt.getTime() < this.props.createdAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Notification delivery attempt date cannot be before creation date.',
      );
    }
    if (
      this.props.lastAttemptAt !== undefined &&
      attemptedAt.getTime() < this.props.lastAttemptAt.getTime()
    ) {
      throw new NotificationDeliveryInvalidStatusException(
        'Notification delivery attempt date cannot move backwards.',
      );
    }

    this.props.attempts += 1;
    this.props.lastAttemptAt =
      NotificationDeliveryEntity.cloneDate(attemptedAt);
    this.props.nextAttemptAt = undefined;
    this.touch(attemptedAt);
    this.validateInvariants();
  }

  /**
   * Records a retryable provider failure. The delivery remains PENDING.
   * The application layer chooses the backoff and supplies nextAttemptAt.
   * Call recordAttempt() once for the attempt before calling this method.
   */
  public scheduleRetry(
    failureReason: string,
    nextAttemptAt: Date,
    failureCode?: string,
    failedAttemptAt: Date = new Date(),
  ): void {
    this.ensurePending();
    this.ensureFailureReason(failureReason);
    NotificationDeliveryEntity.ensureValidDate(
      failedAttemptAt,
      'failed attempt date',
    );
    NotificationDeliveryEntity.ensureValidDate(
      nextAttemptAt,
      'next attempt date',
    );

    if (this.props.lastAttemptAt === undefined) {
      throw new NotificationException(
        'A retry can only be scheduled after a provider attempt has been recorded.',
      );
    }
    if (failedAttemptAt.getTime() < this.props.lastAttemptAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Failure time cannot be before the recorded attempt time.',
      );
    }
    if (nextAttemptAt.getTime() < failedAttemptAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Next attempt time cannot be before the failed attempt time.',
      );
    }
    if (!this.hasAttemptsRemaining()) {
      throw new NotificationDeliveryInvalidStatusException(
        'No attempts remain; the delivery must be marked permanently failed.',
      );
    }

    this.props.failureReason = NotificationDeliveryEntity.normalizeText(
      failureReason,
      'failure reason',
    );
    this.props.failureCode =
      failureCode === undefined
        ? undefined
        : NotificationDeliveryEntity.normalizeText(failureCode, 'failure code');
    this.props.nextAttemptAt =
      NotificationDeliveryEntity.cloneDate(nextAttemptAt);
    this.touch(failedAttemptAt);
    this.validateInvariants();
  }

  public get failureCode(): string | undefined {
    return this.props.failureCode;
  }

  // ---------------------------------------------------------------------------
  // Failure information
  // ---------------------------------------------------------------------------

  public get failureReason(): string | undefined {
    return this.props.failureReason;
  }

  public hasFailureReason(): boolean {
    return this.props.failureReason !== undefined;
  }

  // ---------------------------------------------------------------------------
  // Lifecycle — provider accepted
  // ---------------------------------------------------------------------------

  /**
   * Marks provider acceptance. SENT means accepted by the provider/channel;
   * it does not mean the recipient has received or read the message.
   */
  public send(sentAt: Date = new Date()): void {
    this.ensurePending();
    NotificationDeliveryEntity.ensureValidDate(sentAt, 'sent date');

    if (this.props.attempts < 1 || this.props.lastAttemptAt === undefined) {
      throw new NotificationException(
        'A provider attempt must be recorded before a delivery can be sent.',
      );
    }
    if (sentAt.getTime() < this.props.lastAttemptAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Sent date cannot be before the latest provider attempt.',
      );
    }

    this.props.status = NotificationDeliveryStatus.sent();
    this.props.sentAt = NotificationDeliveryEntity.cloneDate(sentAt);
    this.props.nextAttemptAt = undefined;
    this.props.failureReason = undefined;
    this.props.failureCode = undefined;
    this.touch(sentAt);
    this.validateInvariants();
  }

  // ---------------------------------------------------------------------------
  // Lifecycle — delivered
  // ---------------------------------------------------------------------------

  public deliver(deliveredAt: Date = new Date()): void {
    if (!this.isSent()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Only a sent notification delivery can be marked as delivered.',
      );
    }
    NotificationDeliveryEntity.ensureValidDate(deliveredAt, 'delivered date');
    if (this.props.sentAt === undefined) {
      throw new NotificationException(
        'A sent notification delivery must have a sent date.',
      );
    }
    if (deliveredAt.getTime() < this.props.sentAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Delivered date cannot be before sent date.',
      );
    }

    this.props.status = NotificationDeliveryStatus.delivered();
    this.props.deliveredAt = NotificationDeliveryEntity.cloneDate(deliveredAt);
    this.touch(deliveredAt);
    this.validateInvariants();
  }

  // ---------------------------------------------------------------------------
  // Lifecycle — permanently failed
  // ---------------------------------------------------------------------------

  /**
   * Marks delivery permanently failed, normally after attempts are exhausted
   * or when the application classifies the error as non-retryable.
   */
  public fail(
    failureReason: string,
    failedAt: Date = new Date(),
    failureCode?: string,
  ): void {
    this.ensurePending();
    this.ensureFailureReason(failureReason);
    NotificationDeliveryEntity.ensureValidDate(failedAt, 'failed date');

    if (failedAt.getTime() < this.props.createdAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Failed date cannot be before creation date.',
      );
    }
    if (
      this.props.lastAttemptAt !== undefined &&
      failedAt.getTime() < this.props.lastAttemptAt.getTime()
    ) {
      throw new NotificationDeliveryInvalidStatusException(
        'Failed date cannot be before the latest attempt.',
      );
    }

    this.props.status = NotificationDeliveryStatus.failed();
    this.props.failedAt = NotificationDeliveryEntity.cloneDate(failedAt);
    this.props.failureReason = NotificationDeliveryEntity.normalizeText(
      failureReason,
      'failure reason',
    );
    this.props.failureCode =
      failureCode === undefined
        ? undefined
        : NotificationDeliveryEntity.normalizeText(failureCode, 'failure code');
    this.props.nextAttemptAt = undefined;
    this.touch(failedAt);
    this.validateInvariants();
  }

  // ---------------------------------------------------------------------------
  // Lifecycle — cancelled
  // ---------------------------------------------------------------------------

  public cancel(cancelledAt: Date = new Date()): void {
    this.ensurePending();
    NotificationDeliveryEntity.ensureValidDate(cancelledAt, 'cancelled date');

    if (cancelledAt.getTime() < this.props.createdAt.getTime()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Cancelled date cannot be before creation date.',
      );
    }

    this.props.status = NotificationDeliveryStatus.cancelled();
    this.props.cancelledAt = NotificationDeliveryEntity.cloneDate(cancelledAt);
    this.props.nextAttemptAt = undefined;
    this.touch(cancelledAt);
    this.validateInvariants();
  }

  // ---------------------------------------------------------------------------
  // Timestamps and audit
  // ---------------------------------------------------------------------------

  public get sentAt(): Date | undefined {
    return NotificationDeliveryEntity.cloneOptionalDate(this.props.sentAt);
  }

  public get deliveredAt(): Date | undefined {
    return NotificationDeliveryEntity.cloneOptionalDate(this.props.deliveredAt);
  }

  public get failedAt(): Date | undefined {
    return NotificationDeliveryEntity.cloneOptionalDate(this.props.failedAt);
  }

  public get cancelledAt(): Date | undefined {
    return NotificationDeliveryEntity.cloneOptionalDate(this.props.cancelledAt);
  }

  public get createdAt(): Date {
    return NotificationDeliveryEntity.cloneDate(this.props.createdAt);
  }

  public get updatedAt(): Date {
    return NotificationDeliveryEntity.cloneDate(this.props.updatedAt);
  }

  public setUpdatedAt(updatedAt: Date): void {
    NotificationDeliveryEntity.ensureValidDate(updatedAt, 'updated date');
    if (updatedAt.getTime() < this.props.createdAt.getTime()) {
      throw new NotificationException(
        'Notification delivery updated date cannot be before creation date.',
      );
    }
    if (updatedAt.getTime() < this.props.updatedAt.getTime()) {
      throw new NotificationException(
        'Notification delivery updated date cannot move backwards.',
      );
    }
    this.props.updatedAt = NotificationDeliveryEntity.cloneDate(updatedAt);
  }

  // ---------------------------------------------------------------------------
  // Guards and invariants
  // ---------------------------------------------------------------------------

  private ensurePending(): void {
    if (!this.isPending()) {
      throw new NotificationDeliveryInvalidStatusException(
        'Notification delivery must be pending for this operation.',
      );
    }
  }

  private validateInvariants(): void {
    NotificationDeliveryEntity.ensureNotificationId(this.props.notificationId);
    NotificationDeliveryEntity.ensureChannel(this.props.channel);
    if (this.props.status === undefined) {
      throw new NotificationException(
        'Notification delivery status is required.',
      );
    }

    NotificationDeliveryEntity.ensureNonNegativeInteger(
      this.props.attempts,
      'attempts',
    );
    NotificationDeliveryEntity.ensurePositiveInteger(
      this.props.maxAttempts,
      'maxAttempts',
    );
    if (this.props.attempts > this.props.maxAttempts) {
      throw new NotificationException(
        'Notification delivery attempts cannot exceed maxAttempts.',
      );
    }

    if (this.props.provider !== undefined) {
      NotificationDeliveryEntity.normalizeText(this.props.provider, 'provider');
    }
    if (
      this.props.providerReference !== undefined &&
      this.props.providerReference === null
    ) {
      throw new NotificationException(
        'Notification delivery provider reference is invalid.',
      );
    }

    this.ensureOptionalDate(this.props.nextAttemptAt, 'next attempt date');
    this.ensureOptionalDate(this.props.lastAttemptAt, 'last attempt date');
    this.ensureOptionalDate(this.props.sentAt, 'sent date');
    this.ensureOptionalDate(this.props.deliveredAt, 'delivered date');
    this.ensureOptionalDate(this.props.failedAt, 'failed date');
    this.ensureOptionalDate(this.props.cancelledAt, 'cancelled date');

    if (this.props.failureReason !== undefined) {
      this.ensureFailureReason(this.props.failureReason);
    }
    if (this.props.failureCode !== undefined) {
      NotificationDeliveryEntity.normalizeText(
        this.props.failureCode,
        'failure code',
      );
    }

    NotificationDeliveryEntity.ensureValidDate(
      this.props.createdAt,
      'creation date',
    );
    NotificationDeliveryEntity.ensureValidDate(
      this.props.updatedAt,
      'updated date',
    );
    if (this.props.updatedAt.getTime() < this.props.createdAt.getTime()) {
      throw new NotificationException(
        'Notification delivery updated date cannot be before creation date.',
      );
    }

    if (this.props.attempts === 0 && this.props.lastAttemptAt !== undefined) {
      throw new NotificationException(
        'A delivery without attempts cannot have lastAttemptAt.',
      );
    }
    if (this.props.attempts > 0 && this.props.lastAttemptAt === undefined) {
      throw new NotificationException(
        'A delivery with attempts must have lastAttemptAt.',
      );
    }
    if (
      this.props.lastAttemptAt !== undefined &&
      this.props.lastAttemptAt.getTime() < this.props.createdAt.getTime()
    ) {
      throw new NotificationException(
        'Last attempt date cannot be before creation date.',
      );
    }
    if (this.props.nextAttemptAt !== undefined) {
      if (!this.isPending()) {
        throw new NotificationException(
          'Only a pending delivery can have a next attempt date.',
        );
      }
      if (
        this.props.lastAttemptAt === undefined ||
        this.props.nextAttemptAt.getTime() < this.props.lastAttemptAt.getTime()
      ) {
        throw new NotificationException(
          'Next attempt date must be at or after the last attempt date.',
        );
      }
      if (this.props.failureReason === undefined) {
        throw new NotificationException(
          'A scheduled retry must retain its latest failure reason.',
        );
      }
    }

    this.ensureLifecycleConsistency();
  }

  private ensureLifecycleConsistency(): void {
    const p = this.props;

    if (p.sentAt !== undefined && p.sentAt.getTime() < p.createdAt.getTime()) {
      throw new NotificationException(
        'Sent date cannot be before creation date.',
      );
    }
    if (p.deliveredAt !== undefined) {
      if (
        p.sentAt === undefined ||
        p.deliveredAt.getTime() < p.sentAt.getTime()
      ) {
        throw new NotificationException(
          'Delivered date requires a sent date and cannot precede it.',
        );
      }
    }
    if (
      p.failedAt !== undefined &&
      p.failedAt.getTime() < p.createdAt.getTime()
    ) {
      throw new NotificationException(
        'Failed date cannot be before creation date.',
      );
    }
    if (
      p.cancelledAt !== undefined &&
      p.cancelledAt.getTime() < p.createdAt.getTime()
    ) {
      throw new NotificationException(
        'Cancelled date cannot be before creation date.',
      );
    }

    if (p.status.isPending()) {
      if (p.sentAt || p.deliveredAt || p.failedAt || p.cancelledAt) {
        throw new NotificationException(
          'A PENDING delivery cannot have terminal lifecycle timestamps.',
        );
      }
      return;
    }
    if (p.status.isSent()) {
      if (!p.sentAt || p.deliveredAt || p.failedAt || p.cancelledAt) {
        throw new NotificationException(
          'SENT delivery lifecycle timestamps are inconsistent.',
        );
      }
      return;
    }
    if (p.status.isDelivered()) {
      if (!p.sentAt || !p.deliveredAt || p.failedAt || p.cancelledAt) {
        throw new NotificationException(
          'DELIVERED delivery lifecycle timestamps are inconsistent.',
        );
      }
      return;
    }
    if (p.status.isFailed()) {
      if (
        !p.failedAt ||
        p.sentAt ||
        p.deliveredAt ||
        p.cancelledAt ||
        p.failureReason === undefined ||
        p.nextAttemptAt !== undefined
      ) {
        throw new NotificationException(
          'FAILED delivery lifecycle information is inconsistent.',
        );
      }
      return;
    }
    if (p.status.isCancelled()) {
      if (
        !p.cancelledAt ||
        p.sentAt ||
        p.deliveredAt ||
        p.failedAt ||
        p.nextAttemptAt !== undefined
      ) {
        throw new NotificationException(
          'CANCELLED delivery lifecycle timestamps are inconsistent.',
        );
      }
      return;
    }
    throw new NotificationException(
      'Notification delivery lifecycle status is invalid.',
    );
  }

  private static ensureNotificationId(id: UniqueEntityId): void {
    if (!(id instanceof UniqueEntityId)) {
      throw new NotificationException(
        'Notification delivery notification identity must be valid.',
      );
    }
  }

  private static ensureChannel(channel: NotificationChannel): void {
    if (channel === undefined || channel === null) {
      throw new NotificationException(
        'Notification delivery channel is required.',
      );
    }
  }

  private static ensureNonNegativeInteger(value: number, name: string): void {
    if (!Number.isInteger(value) || value < 0) {
      throw new NotificationException(
        `Notification delivery ${name} must be a non-negative integer.`,
      );
    }
  }

  private static ensurePositiveInteger(value: number, name: string): void {
    if (!Number.isInteger(value) || value < 1) {
      throw new NotificationException(
        `Notification delivery ${name} must be a positive integer.`,
      );
    }
  }

  private static ensureValidDate(value: Date, name: string): void {
    if (!(value instanceof Date) || !Number.isFinite(value.getTime())) {
      throw new NotificationException(
        `Notification delivery ${name} must be a valid date.`,
      );
    }
  }

  private ensureOptionalDate(value: Date | undefined, name: string): void {
    if (value !== undefined)
      NotificationDeliveryEntity.ensureValidDate(value, name);
  }

  private ensureFailureReason(reason: string): void {
    NotificationDeliveryEntity.normalizeText(reason, 'failure reason');
  }

  private static normalizeText(value: string, name: string): string {
    if (typeof value !== 'string' || value.trim().length === 0) {
      throw new NotificationException(
        `Notification delivery ${name} must be a non-empty string.`,
      );
    }
    return value.trim();
  }

  private static cloneDate(value: Date): Date {
    if (!(value instanceof Date) || !Number.isFinite(value.getTime())) {
      throw new NotificationException(
        'Notification delivery date must be valid.',
      );
    }
    return new Date(value.getTime());
  }

  private static cloneOptionalDate(value: Date | undefined): Date | undefined {
    return value === undefined
      ? undefined
      : NotificationDeliveryEntity.cloneDate(value);
  }
}
