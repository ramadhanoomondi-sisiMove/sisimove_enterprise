import type { Command } from '../../../../foundation/kernel/application/command';

import type { NotificationPublicId } from '../../domain/value-objects/notification-public-id.vo';

import type { NotificationDeliveryPublicId } from '../../domain/value-objects/notification-delivery-public-id.vo';

export class RecordNotificationDeliveryAttemptCommand implements Command {
  public constructor(
    public readonly notificationPublicId: NotificationPublicId,

    public readonly deliveryPublicId: NotificationDeliveryPublicId,

    public readonly correlationId: string,

    public readonly causationId?: string,

    public readonly attemptedAt: Date | undefined = undefined,
  ) {}
}

export default RecordNotificationDeliveryAttemptCommand;
