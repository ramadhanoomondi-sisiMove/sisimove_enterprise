
// -----------------------------------------------------------------------------
// sisiMove — Journey Unread Message Indicator
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the unread message count for a journey conversation.
// - Remain independent of messaging data retrieval.
// - Reuse the shared design-system Badge primitive.
// - Avoid deriving unread state from incomplete conversation data.
//
// Architectural notes:
// - The parent component supplies the unread count.
// - This component does not fetch messages or conversation data.
// - An unavailable unread count must not be represented as zero implicitly
//   by a backend-derived assumption.
//
// -----------------------------------------------------------------------------

import { Badge } from '@/components/ui/badge';

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

export interface JourneyUnreadMessageIndicatorProps {
  /**
   * Number of unread messages supplied by the consuming component.
   *
   * A value of zero or less hides the indicator.
   */
  readonly unreadCount: number;

  /**
   * Maximum count displayed before using the abbreviated form.
   *
   * Defaults to 99.
   */
  readonly maxCount?: number;

  /**
   * Optional accessible label prefix.
   *
   * Defaults to "Unread messages".
   */
  readonly accessibleLabel?: string;

  /**
   * Additional CSS classes.
   */
  readonly className?: string;
}

// -----------------------------------------------------------------------------
// Journey Unread Message Indicator
// -----------------------------------------------------------------------------

export function JourneyUnreadMessageIndicator({
  unreadCount,
  maxCount = 99,
  accessibleLabel = 'Unread messages',
  className,
}: JourneyUnreadMessageIndicatorProps) {
  if (
    !Number.isFinite(unreadCount) ||
    unreadCount <= 0
  ) {
    return null;
  }

  const normalizedMaxCount =
    Number.isFinite(maxCount) && maxCount > 0
      ? Math.floor(maxCount)
      : 99;

  const displayCount =
    unreadCount > normalizedMaxCount
      ? `${normalizedMaxCount}+`
      : String(Math.floor(unreadCount));

  const accessibleDescription =
    `${accessibleLabel}: ${Math.floor(unreadCount)}`;

  return (
    <Badge
      variant="brand"
      size="sm"
      className={className}
      aria-label={accessibleDescription}
      title={accessibleDescription}
    >
      {displayCount}
    </Badge>
  );
}

export default JourneyUnreadMessageIndicator;
