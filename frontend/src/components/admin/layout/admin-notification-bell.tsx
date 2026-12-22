
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Notification Bell
// -----------------------------------------------------------------------------
//
// Administrative notification entry point.
//
// Responsibilities:
// - load notifications through the Admin Notifications query;
// - resolve the authenticated administrator identity;
// - display unread notifications addressed to the current administrator;
// - derive unread state from backend-authoritative notification status;
// - animate the bell when unread notifications exist;
// - play a short chime when a new unread notification arrives;
// - navigate to the Admin Notifications Control Center.
//
// Domain rule:
//
//     AdminNotificationStatus.SENT === unread
//
// PENDING is intentionally NOT considered unread.
//
// Recipient rule:
//
//     notification.recipientPublicId === session.identityPublicId
//
// Audio behaviour:
// - existing notifications do not trigger sound on initial load;
// - newly received unread notifications trigger a short chime;
// - audio is enabled after the first user interaction;
// - no notification lifecycle mutation is performed.
//
// -----------------------------------------------------------------------------

import {
  useEffect,
  useMemo,
  useRef,
  type ComponentPropsWithoutRef,
} from 'react';

import Link from 'next/link';

import { Bell } from 'lucide-react';

import {
  useAdminNotifications,
} from '@/features/admin/communications/notifications/hooks';

import {
  AdminNotificationStatus,
} from '@/features/admin/communications/notifications/models';

import {
  useAuthentication,
} from '@/features/authentication/state';

import {
  ADMIN_ROUTES,
} from '@/foundation/routing/admin-routes';

import { cn } from '@/foundation/utils';

// -----------------------------------------------------------------------------
// Props
// -----------------------------------------------------------------------------

export interface AdminNotificationBellProps
  extends Omit<
    ComponentPropsWithoutRef<typeof Link>,
    'children' | 'href'
  > {
  readonly showLabel?: boolean;
  readonly href?: string;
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

  oscillator.frequency.setValueAtTime(784, now);
  oscillator.frequency.setValueAtTime(
    1046.5,
    now + 0.14,
  );

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(
    0.16,
    now + 0.025,
  );
  gain.gain.setValueAtTime(0.16, now + 0.14);
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    now + 0.38,
  );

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
// Admin Notification Bell
// -----------------------------------------------------------------------------

export function AdminNotificationBell({
  showLabel = false,
  href = ADMIN_ROUTES.NOTIFICATIONS,
  className,
  'aria-label': ariaLabel,
  ...props
}: AdminNotificationBellProps) {
  // ---------------------------------------------------------------------------
  // Authentication
  // ---------------------------------------------------------------------------

  const {
    isAuthenticated,
    session,
  } = useAuthentication();

  const currentAdminPublicId =
    isAuthenticated
      ? session?.identityPublicId ?? ''
      : '';

  const hasAuthenticatedIdentity =
    currentAdminPublicId.length > 0;

  // ---------------------------------------------------------------------------
  // Admin Notification Query
  // ---------------------------------------------------------------------------

  const {
    notifications,
    isLoading,
  } = useAdminNotifications();

  // ---------------------------------------------------------------------------
  // Recipient Notifications
  // ---------------------------------------------------------------------------

  const recipientNotifications = useMemo(
    () => {
      if (!hasAuthenticatedIdentity) {
        return [];
      }

      return notifications.filter(
        (notification) =>
          notification.recipientPublicId ===
          currentAdminPublicId,
      );
    },
    [
      notifications,
      currentAdminPublicId,
      hasAuthenticatedIdentity,
    ],
  );

  // ---------------------------------------------------------------------------
  // Audio References
  // ---------------------------------------------------------------------------

  const audioContextRef = useRef<AudioContext | null>(
    null,
  );

  const seenNotificationIdsRef = useRef<Set<string> | null>(
    null,
  );

  // ---------------------------------------------------------------------------
  // Enable Browser Audio After User Interaction
  // ---------------------------------------------------------------------------

  useEffect(() => {
    const unlockAudio = () => {
      if (!audioContextRef.current) {
        const AudioContextConstructor =
          window.AudioContext;

        if (!AudioContextConstructor) {
          return;
        }

        audioContextRef.current =
          new AudioContextConstructor();
      }

      const audioContext = audioContextRef.current;

      if (audioContext.state === 'suspended') {
        void audioContext.resume().catch(() => {
          // Browser audio restrictions are handled gracefully.
        });
      }

      window.removeEventListener(
        'pointerdown',
        unlockAudio,
      );

      window.removeEventListener(
        'keydown',
        unlockAudio,
      );
    };

    window.addEventListener(
      'pointerdown',
      unlockAudio,
    );

    window.addEventListener(
      'keydown',
      unlockAudio,
    );

    return () => {
      window.removeEventListener(
        'pointerdown',
        unlockAudio,
      );

      window.removeEventListener(
        'keydown',
        unlockAudio,
      );
    };
  }, []);

  // ---------------------------------------------------------------------------
  // Audio Context Cleanup
  // ---------------------------------------------------------------------------

  useEffect(() => {
    return () => {
      const audioContext = audioContextRef.current;

      if (
        audioContext &&
        audioContext.state !== 'closed'
      ) {
        void audioContext.close().catch(() => {
          // Ignore cleanup errors.
        });

        audioContextRef.current = null;
      }
    };
  }, []);

  // ---------------------------------------------------------------------------
  // Reset Notification Baseline When Identity Changes
  // ---------------------------------------------------------------------------

  useEffect(() => {
    seenNotificationIdsRef.current = null;
  }, [currentAdminPublicId]);

  // ---------------------------------------------------------------------------
  // Detect Newly Received Unread Notifications
  // ---------------------------------------------------------------------------

  useEffect(() => {
    if (
      isLoading ||
      !hasAuthenticatedIdentity
    ) {
      return;
    }

    const currentIds = recipientNotifications.map(
      (notification) => notification.publicId,
    );

    // Establish the initial baseline without playing a sound.
    if (seenNotificationIdsRef.current === null) {
      seenNotificationIdsRef.current = new Set(
        currentIds,
      );

      return;
    }

    const previouslySeenIds =
      seenNotificationIdsRef.current;

    const hasNewUnreadNotification =
      recipientNotifications.some(
        (notification) =>
          notification.status ===
            AdminNotificationStatus.SENT &&
          !previouslySeenIds.has(
            notification.publicId,
          ),
      );

    // Retain previously observed IDs.
    for (const notificationId of currentIds) {
      previouslySeenIds.add(notificationId);
    }

    if (
      hasNewUnreadNotification &&
      audioContextRef.current
    ) {
      playNotificationChime(
        audioContextRef.current,
      );
    }
  }, [
    recipientNotifications,
    isLoading,
    hasAuthenticatedIdentity,
  ]);

  // ---------------------------------------------------------------------------
  // Unread State
  // ---------------------------------------------------------------------------

  const unreadCount = recipientNotifications.filter(
    (notification) =>
      notification.status ===
      AdminNotificationStatus.SENT,
  ).length;

  const hasUnreadNotifications = unreadCount > 0;

  // ---------------------------------------------------------------------------
  // Accessible Label
  // ---------------------------------------------------------------------------

  const accessibleLabel =
    ariaLabel ??
    (hasUnreadNotifications
      ? `Open admin notifications. ${unreadCount} unread ${
          unreadCount === 1
            ? 'notification'
            : 'notifications'
        }.`
      : 'Open admin notifications');

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Link
      {...props}
      href={href}
      aria-label={accessibleLabel}
      aria-busy={
        isLoading ||
        !hasAuthenticatedIdentity ||
        undefined
      }
      className={cn(
        'relative',
        'inline-flex',
        'min-h-9',
        'min-w-9',
        'shrink-0',
        'items-center',
        'justify-center',
        'gap-2',
        'rounded-lg',
        'text-[var(--muted-foreground)]',
        'transition-colors',
        'hover:bg-[var(--muted)]',
        'hover:text-[var(--foreground)]',
        'focus-visible:outline-none',
        'focus-visible:ring-2',
        'focus-visible:ring-[var(--ring)]',
        showLabel && 'px-3',
        className,
      )}
    >
      <span className="relative inline-flex shrink-0">
        <Bell
          aria-hidden="true"
          className={cn(
            'h-[18px]',
            'w-[18px]',
            hasUnreadNotifications &&
              'text-[var(--danger)]',
            hasUnreadNotifications &&
              'notification-bell-active',
          )}
        />

        {hasUnreadNotifications && (
          <UnreadCountBadge count={unreadCount} />
        )}

        {!hasUnreadNotifications &&
          (isLoading || !hasAuthenticatedIdentity) && (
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
        {!hasAuthenticatedIdentity
          ? 'Waiting for authenticated administrator identity.'
          : isLoading
            ? 'Loading admin notification status.'
            : hasUnreadNotifications
              ? `${unreadCount} unread ${
                  unreadCount === 1
                    ? 'notification'
                    : 'notifications'
                } available.`
              : 'No unread admin notifications.'}
      </span>
    </Link>
  );
}

export default AdminNotificationBell;
