
'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

import { Button, Dialog } from '@/components/ui';

import type {
  AdminCreateNotificationRequest,
} from '@/features/admin/communications/notifications';

import {
  AdminNotificationPriority,
  AdminNotificationType,
} from '@/features/admin/communications/notifications';

// =============================================================================
// Types
// =============================================================================

export interface NotificationCreateDialogProps {
  readonly open: boolean;
  readonly isPending?: boolean;
  readonly onSubmit: (
    request: AdminCreateNotificationRequest,
  ) => void;
  readonly onClose: () => void;
}

// =============================================================================
// Constants
// =============================================================================

const NOTIFICATION_TYPES: AdminNotificationType[] = [
  AdminNotificationType.JOURNEY,
  AdminNotificationType.BOOKING,
  AdminNotificationType.PAYMENT,
  AdminNotificationType.WALLET,
  AdminNotificationType.TRUST,
  AdminNotificationType.VERIFICATION,
  AdminNotificationType.MESSAGE,
  AdminNotificationType.SUPPORT,
  AdminNotificationType.SYSTEM,
];

const NOTIFICATION_PRIORITIES: AdminNotificationPriority[] = [
  AdminNotificationPriority.LOW,
  AdminNotificationPriority.NORMAL,
  AdminNotificationPriority.HIGH,
  AdminNotificationPriority.CRITICAL,
];

// =============================================================================
// Component
// =============================================================================

export function NotificationCreateDialog({
  open,
  isPending = false,
  onSubmit,
  onClose,
}: NotificationCreateDialogProps) {
  const [recipientPublicId, setRecipientPublicId] = useState('');
  const [type, setType] = useState<AdminNotificationType>(
    AdminNotificationType.SYSTEM,
  );
  const [priority, setPriority] =
    useState<AdminNotificationPriority>(
      AdminNotificationPriority.NORMAL,
    );

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const [referenceType, setReferenceType] = useState('');
  const [referencePublicId, setReferencePublicId] = useState('');
  const [eventType, setEventType] = useState('');
  const [eventPublicId, setEventPublicId] = useState('');

  const referenceIncomplete =
    Boolean(referenceType.trim()) !==
    Boolean(referencePublicId.trim());

  const eventIncomplete =
    Boolean(eventType.trim()) !==
    Boolean(eventPublicId.trim());

  const canSubmit =
    recipientPublicId.trim().length > 0 &&
    title.trim().length > 0 &&
    body.trim().length > 0 &&
    !referenceIncomplete &&
    !eventIncomplete &&
    !isPending;

  const resetForm = () => {
    setRecipientPublicId('');
    setType(AdminNotificationType.SYSTEM);
    setPriority(AdminNotificationPriority.NORMAL);
    setTitle('');
    setBody('');
    setReferenceType('');
    setReferencePublicId('');
    setEventType('');
    setEventPublicId('');
  };

  const handleClose = () => {
    if (isPending) return;

    resetForm();
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!canSubmit) return;

    const request: AdminCreateNotificationRequest = {
      recipientPublicId: recipientPublicId.trim(),
      type,
      priority,
      title: title.trim(),
      body: body.trim(),

      ...(referenceType.trim()
        ? {
            referenceType: referenceType.trim(),
            referencePublicId: referencePublicId.trim(),
          }
        : {}),

      ...(eventType.trim()
        ? {
            eventType: eventType.trim(),
            eventPublicId: eventPublicId.trim(),
          }
        : {}),
    };

    onSubmit(request);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) {
          handleClose();
        }
      }}
      title="Create notification"
      description="Compose and create a notification for a member."
      size="lg"
      closeOnBackdropClick={!isPending}
      closeOnEscape={!isPending}
      showCloseButton={!isPending}
      footer={
        <div className="flex w-full justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button
            type="submit"
            form="notification-create-form"
            size="sm"
            disabled={!canSubmit}
            loading={isPending}
          >
            Create notification
          </Button>
        </div>
      }
    >
      <form
        id="notification-create-form"
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Recipient */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-recipient"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Recipient public ID *
          </label>

          <input
            id="notification-recipient"
            value={recipientPublicId}
            onChange={(event) =>
              setRecipientPublicId(event.target.value)
            }
            placeholder="Enter member public ID"
            required
            disabled={isPending}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* Type and priority */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="notification-type"
              className="text-sm font-medium text-[var(--foreground)]"
            >
              Notification type *
            </label>

            <select
              id="notification-type"
              value={type}
              onChange={(event) =>
                setType(event.target.value as AdminNotificationType)
              }
              disabled={isPending}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            >
              {NOTIFICATION_TYPES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="notification-priority"
              className="text-sm font-medium text-[var(--foreground)]"
            >
              Priority *
            </label>

            <select
              id="notification-priority"
              value={priority}
              onChange={(event) =>
                setPriority(
                  event.target.value as AdminNotificationPriority,
                )
              }
              disabled={isPending}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            >
              {NOTIFICATION_PRIORITIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-title"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Title *
          </label>

          <input
            id="notification-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter notification title"
            required
            maxLength={200}
            disabled={isPending}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* Message body */}
        <div className="space-y-1.5">
          <label
            htmlFor="notification-body"
            className="text-sm font-medium text-[var(--foreground)]"
          >
            Message body *
          </label>

          <textarea
            id="notification-body"
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Write the notification message"
            required
            rows={4}
            disabled={isPending}
            className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
          />
        </div>

        {/* Reference metadata */}
        <div className="space-y-3 border-t border-[var(--border)] pt-4">
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Reference metadata
            </h3>

            <p className="text-xs text-[var(--foreground-secondary)]">
              Optional. Supply both fields or leave both empty.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              value={referenceType}
              onChange={(event) =>
                setReferenceType(event.target.value)
              }
              placeholder="Reference type"
              aria-label="Reference type"
              disabled={isPending}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            />

            <input
              value={referencePublicId}
              onChange={(event) =>
                setReferencePublicId(event.target.value)
              }
              placeholder="Reference public ID"
              aria-label="Reference public ID"
              disabled={isPending}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            />
          </div>

          {referenceIncomplete && (
            <p className="text-xs text-[var(--danger)]">
              Provide both reference fields or leave both empty.
            </p>
          )}
        </div>

        {/* Source event metadata */}
        <div className="space-y-3 border-t border-[var(--border)] pt-4">
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)]">
              Source event metadata
            </h3>

            <p className="text-xs text-[var(--foreground-secondary)]">
              Optional. Supply both fields or leave both empty.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              value={eventType}
              onChange={(event) => setEventType(event.target.value)}
              placeholder="Event type"
              aria-label="Event type"
              disabled={isPending}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            />

            <input
              value={eventPublicId}
              onChange={(event) =>
                setEventPublicId(event.target.value)
              }
              placeholder="Event public ID"
              aria-label="Event public ID"
              disabled={isPending}
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] outline-none focus:border-[var(--primary)]"
            />
          </div>

          {eventIncomplete && (
            <p className="text-xs text-[var(--danger)]">
              Provide both event fields or leave both empty.
            </p>
          )}
        </div>
      </form>
    </Dialog>
  );
}

export default NotificationCreateDialog;
