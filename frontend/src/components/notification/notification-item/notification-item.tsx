
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Notification Item
// -----------------------------------------------------------------------------
//
// Presentational notification entry.
//
// Responsibilities:
// - display backend-provided notification content;
// - communicate notification type and priority visually;
// - distinguish SENT notifications from read states;
// - provide navigation to a known notification detail route;
// - present the SisiMove welcome notification as a featured community
//   onboarding experience;
// - guide new members to the canonical verification route;
// - preserve accessible notification semantics.
//
// Non-responsibilities:
// - fetching notification data;
// - marking notifications as read;
// - generating notification content;
// - deciding notification lifecycle state;
// - resolving arbitrary reference URLs;
// - exposing notification delivery state.
//
// Important domain rule:
//
//     NotificationStatus.SENT === unread
//
// PENDING is intentionally not treated as unread.
//
// Navigation rules:
//
//     notification.publicId -> /notifications/:publicId
//     verification          -> AUTHENTICATED_ROUTES.VERIFICATION
//
// -----------------------------------------------------------------------------

import Link from 'next/link';

import {
  Badge,
  Card,
} from '@/components/ui';

import type { Notification } from '@/features/notification/models';

import { isNotificationUnread } from '@/features/notification/models';

import { cn } from '@/foundation/utils';

import { AUTHENTICATED_ROUTES } from '@/foundation/routing';

import { NotificationPriorityIndicator } from '../notification-priority';

import { NotificationTypeIcon } from '../notification-type';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface NotificationItemProps {
  /**
   * Notification supplied by the notification query owner.
   */
  notification: Notification;

  /**
   * Optional class name applied to the notification entry.
   */
  className?: string;
}

// -----------------------------------------------------------------------------
// Constants
// -----------------------------------------------------------------------------

const WELCOME_NOTIFICATION_TITLE =
  'Welcome to the SisiMove Community! 🎉';

// -----------------------------------------------------------------------------
// Helpers
// -----------------------------------------------------------------------------

function formatNotificationTime(
  value: string,
): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return new Intl.DateTimeFormat('en-KE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function getTypeLabel(
  type: Notification['type'],
): string {
  switch (type) {
    case 'JOURNEY':
      return 'Journey';

    case 'BOOKING':
      return 'Booking';

    case 'PAYMENT':
      return 'Payment';

    case 'WALLET':
      return 'Wallet';

    case 'TRUST':
      return 'Trust';

    case 'VERIFICATION':
      return 'Verification';

    case 'MESSAGE':
      return 'Message';

    case 'SUPPORT':
      return 'Support';

    case 'SYSTEM':
      return 'System';

    default:
      return type;
  }
}

// -----------------------------------------------------------------------------
// Unread Indicator
// -----------------------------------------------------------------------------

function UnreadIndicator() {
  return (
    <span
      className={cn(
        'inline-flex',
        'items-center',
        'rounded-full',
        'border',
        'border-[var(--brand)]',
        'bg-[var(--brand-soft)]',
        'px-2',
        'py-0.5',
        'text-[10px]',
        'font-semibold',
        'uppercase',
        'tracking-wide',
        'text-[var(--brand)]',
      )}
    >
      Unread
    </span>
  );
}

// -----------------------------------------------------------------------------
// Welcome Verification Step
// -----------------------------------------------------------------------------

function WelcomeVerificationStep({
  number,
  icon,
  title,
  description,
  requirement,
}: {
  number: string;
  icon: string;
  title: string;
  description: string;
  requirement: string;
}) {
  return (
    <div
      className={cn(
        'flex',
        'gap-3',
        'rounded-[var(--radius-lg)]',
        'border',
        'border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-3.5',
        'sm:p-4',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'flex',
          'h-10',
          'w-10',
          'shrink-0',
          'items-center',
          'justify-center',
          'rounded-[var(--radius-md)]',
          'bg-[var(--brand-soft)]',
          'text-lg',
        )}
      >
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <span
          className={cn(
            'text-[10px]',
            'font-bold',
            'uppercase',
            'tracking-wider',
            'text-[var(--foreground-muted)]',
          )}
        >
          Step {number}
        </span>

        <h3
          className={cn(
            'mt-1',
            'text-sm',
            'font-bold',
            'text-[var(--foreground)]',
          )}
        >
          {title}
        </h3>

        <p
          className={cn(
            'mt-1',
            'text-sm',
            'leading-6',
            'text-[var(--foreground-secondary)]',
          )}
        >
          {description}
        </p>

        <p
          className={cn(
            'mt-2',
            'text-xs',
            'font-semibold',
            'leading-5',
            'text-[var(--brand)]',
          )}
        >
          {requirement}
        </p>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// Featured Welcome Notification Content
// -----------------------------------------------------------------------------

function WelcomeNotificationContent({
  notification,
}: {
  notification: Notification;
}) {
  const paragraphs = notification.body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  // ---------------------------------------------------------------------------
  // Expected welcome notification content
  // ---------------------------------------------------------------------------
  //
  // Paragraph order is supplied by AuthenticationActivatedSubscriber:
  //
  // 0. Community introduction.
  // 1. Safety and trust message.
  // 2. Member verification requirements.
  // 3. Driver verification requirements.
  // 4. Community encouragement.
  // 5. Closing welcome.
  //
  // If the backend content does not match this structure, render the complete
  // backend-provided body instead of silently omitting any content.
  // ---------------------------------------------------------------------------

  const hasExpectedContentStructure = paragraphs.length === 6;

  return (
    <div
      className={cn(
        'w-full',
        'min-w-0',
        'space-y-5',
        'sm:space-y-6',
      )}
    >
      {/* ------------------------------------------------------------------- */}
      {/* Celebratory Introduction */}
      {/* ------------------------------------------------------------------- */}

      <div
        className={cn(
          'relative',
          'min-w-0',
          'overflow-hidden',
          'rounded-[var(--radius-xl)]',
          'border',
          'border-[var(--brand)]/15',
          'bg-[var(--background-brand)]',
          'px-4',
          'py-5',
          'sm:px-7',
          'sm:py-7',
        )}
      >
        <div className="relative z-10">
          <div className="flex flex-wrap items-center gap-2">
            <span
              aria-hidden="true"
              className="text-xl"
            >
              🎉
            </span>

            <span
              className={cn(
                'text-[10px]',
                'font-bold',
                'uppercase',
                'tracking-[0.16em]',
                'text-[var(--brand)]',
              )}
            >
              A new journey begins
            </span>
          </div>

          <h2
            className={cn(
              'mt-3',
              'max-w-2xl',
              'text-xl',
              'font-extrabold',
              'leading-tight',
              'tracking-tight',
              'text-[var(--foreground)]',
              'text-balance',
              'sm:mt-4',
              'sm:text-2xl',
            )}
          >
            {notification.title}
          </h2>

          <p
            className={cn(
              'mt-3',
              'max-w-2xl',
              'text-sm',
              'leading-7',
              'text-[var(--foreground-secondary)]',
              'break-words',
            )}
          >
            {hasExpectedContentStructure
              ? paragraphs[0]
              : notification.body}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none',
            'absolute',
            '-right-5',
            '-top-7',
            'text-7xl',
            'opacity-[0.08]',
          )}
        >
          🧳
        </span>
      </div>

      {/* ------------------------------------------------------------------- */}
      {/* Community Trust Message */}
      {/* ------------------------------------------------------------------- */}

      {hasExpectedContentStructure && (
        <div
          className={cn(
            'rounded-[var(--radius-lg)]',
            'border',
            'border-[var(--success)]/20',
            'bg-[var(--success-soft)]',
            'p-4',
            'sm:p-5',
          )}
        >
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="text-lg"
            >
              🛡️
            </span>

            <h3
              className={cn(
                'text-sm',
                'font-bold',
                'text-[var(--foreground)]',
              )}
            >
              Safety and trust come first
            </h3>
          </div>

          <p
            className={cn(
              'mt-2',
              'text-sm',
              'leading-6',
              'text-[var(--foreground-secondary)]',
            )}
          >
            {paragraphs[1]}
          </p>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Verification Introduction */}
      {/* ------------------------------------------------------------------- */}

      {hasExpectedContentStructure && (
        <section aria-labelledby="welcome-verification-heading">
          <div className="mb-3">
            <h3
              id="welcome-verification-heading"
              className={cn(
                'text-base',
                'font-bold',
                'text-[var(--foreground)]',
              )}
            >
              Your next step: Get verified
            </h3>

            <p
              className={cn(
                'mt-1',
                'text-sm',
                'leading-6',
                'text-[var(--foreground-secondary)]',
              )}
            >
              Here&apos;s how to get started with SisiMove.
            </p>
          </div>

          <div className="space-y-3">
            <WelcomeVerificationStep
              number="01"
              icon="🪪"
              title="Verify your member profile"
              description={paragraphs[2]}
              requirement="Required before booking journeys."
            />

            <WelcomeVerificationStep
              number="02"
              icon="🚗"
              title="Become a verified driver"
              description={paragraphs[3]}
              requirement="Required before publishing journeys."
            />
          </div>
        </section>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Community Encouragement */}
      {/* ------------------------------------------------------------------- */}

      {hasExpectedContentStructure && (
        <div className="space-y-2">
          <p
            className={cn(
              'text-sm',
              'leading-7',
              'text-[var(--foreground-secondary)]',
            )}
          >
            {paragraphs[4]}
          </p>

          <p
            className={cn(
              'text-sm',
              'font-semibold',
              'leading-6',
              'text-[var(--foreground)]',
            )}
          >
            {paragraphs[5]}
          </p>
        </div>
      )}

      {/* ------------------------------------------------------------------- */}
      {/* Verification Action */}
      {/* ------------------------------------------------------------------- */}

      <div
        className={cn(
          'rounded-[var(--radius-xl)]',
          'bg-[var(--brand)]',
          'p-4',
          'text-white',
          'sm:p-6',
        )}
      >
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="shrink-0 text-2xl"
          >
            ✨
          </span>

          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold text-white">
              Ready to get started?
            </h3>

            <p className="mt-1 text-sm leading-6 text-white/90">
              Take the first step towards becoming a verified SisiMove member.
            </p>
          </div>
        </div>

        <Link
          href={AUTHENTICATED_ROUTES.VERIFICATION}
          className={cn(
            'mt-5',
            'inline-flex',
            'min-h-11',
            'w-full',
            'items-center',
            'justify-center',
            'gap-2',
            'rounded-[var(--radius-md)]',
            'bg-white',
            'px-5',
            'py-3',
            'text-sm',
            'font-bold',
            '!text-[#1d4ed8]',
            'shadow-sm',
            'transition-colors',
            'duration-150',
            'hover:bg-blue-50',
            'focus-visible:outline-2',
            'focus-visible:outline-offset-4',
            'focus-visible:outline-white',
            'sm:w-auto',
          )}
        >
          <span className="!text-[#1d4ed8]">
            Verify my profile
          </span>

          <span
            aria-hidden="true"
            className="!text-[#1d4ed8]"
          >
            →
          </span>
        </Link>
      </div>

    </div>
  );
}

// -----------------------------------------------------------------------------
// Featured Welcome Notification Item
// -----------------------------------------------------------------------------

function FeaturedWelcomeNotification({
  notification,
  isUnread,
  formattedTime,
  className,
}: {
  notification: Notification;
  isUnread: boolean;
  formattedTime: string;
  className?: string;
}) {
  return (
    <Card
      variant="default"
      padding="none"
      className={cn(
        'w-full',
        'min-w-0',
        'overflow-hidden',
        'rounded-[var(--radius-xl)]',
        'border',
        'border-[var(--brand)]/20',
        'shadow-[var(--shadow-md)]',
        isUnread && 'ring-1 ring-[var(--brand)]/10',
        className,
      )}
    >
      <div
        className={cn(
          'min-w-0',
          'p-4',
          'sm:p-6',
          'lg:p-7',
        )}
      >
        {/* ----------------------------------------------------------------- */}
        {/* Notification Metadata */}
        {/* ----------------------------------------------------------------- */}

        <div
          className={cn(
            'mb-5',
            'flex',
            'flex-wrap',
            'items-center',
            'justify-between',
            'gap-3',
          )}
        >
          <div className="flex min-w-0 items-center gap-3">
            <NotificationTypeIcon
              type={notification.type}
              priority={notification.priority}
              className="h-11 w-11 shrink-0"
            />

            <div className="min-w-0">
              <p className="text-xs font-semibold text-[var(--foreground-secondary)]">
                SisiMove
              </p>

              <p className="mt-0.5 text-xs text-[var(--foreground-muted)]">
                Community welcome
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isUnread && <UnreadIndicator />}

            {formattedTime && (
              <time
                dateTime={notification.createdAt}
                className="text-xs text-[var(--foreground-muted)]"
              >
                {formattedTime}
              </time>
            )}
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Featured Content */}
        {/* ----------------------------------------------------------------- */}

        <WelcomeNotificationContent
          notification={notification}
        />

        {/* ----------------------------------------------------------------- */}
        {/* Notification Metadata and Detail Navigation */}
        {/* ----------------------------------------------------------------- */}

        <div
          className={cn(
            'mt-5',
            'flex',
            'flex-wrap',
            'items-center',
            'justify-between',
            'gap-3',
            'border-t',
            'border-[var(--border-subtle)]',
            'pt-4',
          )}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" size="sm">
              {getTypeLabel(notification.type)}
            </Badge>

            <NotificationPriorityIndicator
              priority={notification.priority}
            />
          </div>

          <Link
            href={`/notifications/${encodeURIComponent(notification.publicId)}`}
            className={cn(
              'text-xs',
              'font-semibold',
              'text-[var(--brand)]',
              'transition-colors',
              'hover:text-[var(--brand-hover)]',
              'focus-visible:outline-2',
              'focus-visible:outline-offset-4',
              'focus-visible:outline-[var(--brand)]',
            )}
          >
            Read notification details →
          </Link>
        </div>
      </div>
    </Card>
  );
}

// -----------------------------------------------------------------------------
// Standard Notification Item
// -----------------------------------------------------------------------------

function StandardNotificationItem({
  notification,
  isUnread,
  formattedTime,
  className,
}: {
  notification: Notification;
  isUnread: boolean;
  formattedTime: string;
  className?: string;
}) {
  return (
    <Link
      href={`/notifications/${encodeURIComponent(notification.publicId)}`}
      className={cn(
        'block',
        'min-w-0',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-[-2px]',
        className,
      )}
      aria-label={
        isUnread
          ? `${notification.title}. Unread notification.`
          : notification.title
      }
    >
      <Card
        variant="default"
        padding="none"
        className={cn(
          'w-full',
          'min-w-0',
          'rounded-none',
          'border-x-0',
          'border-t-0',
          'border-b',
          'border-[var(--border)]',
          'shadow-none',
          'transition-colors',
          'duration-150',
          'ease-out',
          'hover:bg-[var(--background-subtle)]',
          isUnread && 'border-l-[3px]',
          isUnread && 'border-l-[var(--brand)]',
          isUnread && 'bg-[var(--brand-soft)]',
        )}
      >
        <div
          className={cn(
            'flex',
            'min-w-0',
            'gap-3',
            'px-4',
            'py-3.5',
            'sm:px-5',
            isUnread && 'pl-[13px]',
          )}
        >
          <div className="shrink-0">
            <NotificationTypeIcon
              type={notification.type}
              priority={notification.priority}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p
                    className={cn(
                      'min-w-0',
                      'break-words',
                      'text-sm',
                      'leading-5',
                      isUnread
                        ? 'font-bold text-[var(--foreground)]'
                        : 'font-medium text-[var(--foreground)]',
                    )}
                  >
                    {notification.title}
                  </p>

                  {isUnread && <UnreadIndicator />}
                </div>
              </div>

              {formattedTime && (
                <time
                  dateTime={notification.createdAt}
                  className="shrink-0 text-xs text-[var(--foreground-muted)]"
                >
                  {formattedTime}
                </time>
              )}
            </div>

            <p
              className={cn(
                'mt-1',
                'line-clamp-2',
                'break-words',
                'text-sm',
                'leading-5',
                isUnread
                  ? 'text-[var(--foreground)]'
                  : 'text-[var(--foreground-secondary)]',
              )}
            >
              {notification.body}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="outline" size="sm">
                {getTypeLabel(notification.type)}
              </Badge>

              <NotificationPriorityIndicator
                priority={notification.priority}
              />
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

// -----------------------------------------------------------------------------
// Notification Item
// -----------------------------------------------------------------------------

export function NotificationItem({
  notification,
  className,
}: NotificationItemProps) {
  const isUnread = isNotificationUnread(notification.status);

  const formattedTime = formatNotificationTime(
    notification.createdAt,
  );

  const isWelcomeNotification =
    notification.type === 'SYSTEM' &&
    notification.title === WELCOME_NOTIFICATION_TITLE;

  if (isWelcomeNotification) {
    return (
      <FeaturedWelcomeNotification
        notification={notification}
        isUnread={isUnread}
        formattedTime={formattedTime}
        className={className}
      />
    );
  }

  return (
    <StandardNotificationItem
      notification={notification}
      isUnread={isUnread}
      formattedTime={formattedTime}
      className={className}
    />
  );
}

export default NotificationItem;
