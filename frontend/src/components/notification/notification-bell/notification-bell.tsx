
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Notification Bell
// -----------------------------------------------------------------------------
//
// Authenticated notification entry point for the sisiMove application.
//
// Responsibilities:
// - load the authenticated user's notifications;
// - derive unread state from backend-authoritative notification status;
// - display the latest unread count;
// - continuously animate the bell while unread notifications exist;
// - play a short sound when a new unread notification arrives;
// - expose an accessible notification navigation control;
// - navigate the user to the notification centre.
//
// Important domain rule:
//
//     NotificationStatus.SENT === unread
//
// PENDING is intentionally NOT considered unread.
//
// Audio behaviour:
// - existing notifications do not trigger a sound on initial load;
// - newly received unread notifications trigger a short chime;
// - audio is enabled after the first user interaction with the page;
// - no audio preference or notification lifecycle mutation is performed.
//
// Non-responsibilities:
// - mutating notification state;
// - deciding notification lifecycle rules;
// - generating notification content;
// - rendering the notification list;
// - resolving notification reference destinations;
// - authentication or session management.
//
// -----------------------------------------------------------------------------

import {
  useEffect,
  useRef,
  type ComponentPropsWithoutRef,
} from 'react';

import Link from 'next/link';

import { useNotifications } from '@/features/notification/hooks';
import { isNotificationUnread } from '@/features/notification/models';
import { AUTHENTICATED_ROUTES } from '@/foundation/routing';
import { cn } from '@/foundation/utils';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface NotificationBellProps
  extends Omit<
    ComponentPropsWithoutRef<typeof Link>,
    'children' | 'href'
  > {
  readonly showLabel?: boolean;
  readonly href?: string;
}

// -----------------------------------------------------------------------------
// Icons
// -----------------------------------------------------------------------------

function BellIcon({
  hasUnread,
}: {
  readonly hasUnread: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={cn(
        'h-5 w-5',
        hasUnread && 'text-[var(--danger)]',
        hasUnread && 'notification-bell-active',
      )}
      aria-hidden="true"
    >
      <path
        d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M10 21h4"
        strokeLinecap="round"
      />
    </svg>
  );
}

// -----------------------------------------------------------------------------
// Loading Indicator
// -----------------------------------------------------------------------------

function LoadingIndicator() {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute',
        'right-0',
        'top-0',
        'h-2',
        'w-2',
        'animate-pulse',
        'rounded-full',
        'bg-[var(--brand)]',
        'ring-2',
        'ring-[var(--surface)]',
      )}
    />
  );
}

// -----------------------------------------------------------------------------
// Unread Count Badge
// -----------------------------------------------------------------------------

interface UnreadCountBadgeProps {
  readonly count: number;
}

function UnreadCountBadge({
  count,
}: UnreadCountBadgeProps) {
  if (count <= 0) {
    return null;
  }

  const displayedCount =
    count > 99 ? '99+' : String(count);

  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute',
        '-right-2',
        '-top-2',
        'z-10',
        'inline-flex',
        'h-5',
        'min-w-5',
        'items-center',
        'justify-center',
        'rounded-full',
        'bg-[var(--danger)]',
        'px-1.5',
        'text-[11px]',
        'font-bold',
        'leading-none',
        'text-white',
        'ring-2',
        'ring-[var(--surface)]',
        'shadow-sm',
      )}
    >
      {displayedCount}
    </span>
  );
}

// -----------------------------------------------------------------------------
// Notification Sound
// -----------------------------------------------------------------------------

function playNotificationChime(
  audioContext: AudioContext,
) {
  if (audioContext.state !== 'running') {
    return;
  }

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  const now = audioContext.currentTime;

  oscillator.type = 'sine';

  // A gentle two-tone notification chime.
  oscillator.frequency.setValueAtTime(784, now);
  oscillator.frequency.setValueAtTime(1046.5, now + 0.14);

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.16, now + 0.025);
  gain.gain.setValueAtTime(0.16, now + 0.14);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.4);

  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}

// -----------------------------------------------------------------------------
// Notification Bell
// -----------------------------------------------------------------------------

export function NotificationBell({
  showLabel = false,
  href = AUTHENTICATED_ROUTES.NOTIFICATIONS,
  className,
  'aria-label': ariaLabel,
  ...props
}: NotificationBellProps) {
  // ---------------------------------------------------------------------------
  // Notification Query
  // ---------------------------------------------------------------------------

  const {
    data: notifications,
    isLoading,
  } = useNotifications();

  // ---------------------------------------------------------------------------
  // Audio References
  // ---------------------------------------------------------------------------

  const audioContextRef = useRef<AudioContext | null>(null);

  // Keep track of notifications already observed by this component.
  // This prevents sounds when the initial notification collection loads.
  const seenNotificationIdsRef = useRef<Set<string> | null>(null);

  // ---------------------------------------------------------------------------
  // Enable Browser Audio After User Interaction
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const unlockAudio = () => {
      if (!audioContextRef.current) {
        const AudioContextConstructor = window.AudioContext;

        if (!AudioContextConstructor) {
          return;
        }

        audioContextRef.current = new AudioContextConstructor();
      }

      const audioContext = audioContextRef.current;

      if (audioContext.state === 'suspended') {
        void audioContext.resume().catch(() => {
          // Browser audio restrictions are handled gracefully.
        });
      }

      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };

    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);

    return () => {
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
  }, []);

  // ---------------------------------------------------------------------------
  // Audio Context Cleanup
  // ---------------------------------------------------------------------------

  useEffect(() => {
    return () => {
      const audioContext = audioContextRef.current;

      if (audioContext && audioContext.state !== 'closed') {
        void audioContext.close().catch(() => {
          // Ignore cleanup errors.
        });

        audioContextRef.current = null;
      }
    };
  }, []);

  // ---------------------------------------------------------------------------
  // Detect Newly Received Unread Notifications
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (isLoading || !notifications) {
      return;
    }

    const currentNotifications = notifications;

    const currentIds = currentNotifications.map(
      (notification) => notification.publicId,
    );

    // Initial load: establish the baseline without playing a sound.
    if (seenNotificationIdsRef.current === null) {
      seenNotificationIdsRef.current = new Set(currentIds);
      return;
    }

    const previouslySeenIds = seenNotificationIdsRef.current;

    const hasNewUnreadNotification = currentNotifications.some(
      (notification) =>
        isNotificationUnread(notification.status) &&
        !previouslySeenIds.has(notification.publicId),
    );

    // Retain previously observed IDs even if the query later returns a
    // smaller or differently ordered collection.
    for (const notificationId of currentIds) {
      previouslySeenIds.add(notificationId);
    }

    if (
      hasNewUnreadNotification &&
      audioContextRef.current
    ) {
      playNotificationChime(audioContextRef.current);
    }
  }, [notifications, isLoading]);

  // ---------------------------------------------------------------------------
  // Unread State
  // ---------------------------------------------------------------------------

  const unreadCount =
    notifications?.filter((notification) =>
      isNotificationUnread(notification.status),
    ).length ?? 0;

  const hasUnreadNotifications = unreadCount > 0;

  // ---------------------------------------------------------------------------
  // Accessible Label
  // ---------------------------------------------------------------------------

  const accessibleLabel =
    ariaLabel ??
    (hasUnreadNotifications
      ? `Open notifications. ${unreadCount} unread ${
          unreadCount === 1 ? 'notification' : 'notifications'
        }.`
      : 'Open notifications');

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Link
      {...props}
      href={href}
      aria-label={accessibleLabel}
      aria-busy={isLoading || undefined}
      className={cn(
        'relative',
        'inline-flex',
        'min-h-10',
        'min-w-10',
        'items-center',
        'justify-center',
        'gap-2',
        'rounded-[var(--radius-md)]',
        'border',
        'border-transparent',
        'px-2.5',
        'text-[var(--foreground-secondary)]',
        'transition-colors',
        'duration-150',
        'ease-out',
        'hover:bg-[var(--background-subtle)]',
        'hover:text-[var(--foreground)]',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-2',
        showLabel && 'px-3',
        className,
      )}
    >
      <span className="relative inline-flex shrink-0">
        <BellIcon
          hasUnread={hasUnreadNotifications}
        />

        {hasUnreadNotifications && (
          <UnreadCountBadge count={unreadCount} />
        )}

        {!hasUnreadNotifications && isLoading && (
          <LoadingIndicator />
        )}
      </span>

      {showLabel && (
        <span className="text-sm font-medium">
          Notifications
        </span>
      )}

      <span
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {isLoading
          ? 'Loading notification status.'
          : hasUnreadNotifications
            ? `${unreadCount} unread ${
                unreadCount === 1 ? 'notification' : 'notifications'
              } available.`
            : 'No unread notifications.'}
      </span>
    </Link>
  );
}

export default NotificationBell;
