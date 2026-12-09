
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Messaging Text Message
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Render the content of a text message.
 * - Preserve readable message formatting.
 * - Handle empty content safely.
 * - Keep message presentation independent of API operations.
 *
 * -----------------------------------------------------------------------------
 */

import { cn } from '@/foundation/utils/cn';

// =============================================================================
// Types
// =============================================================================

export interface MessagingTextMessageProps {
  readonly content: string;
  readonly className?: string;
}

// =============================================================================
// Messaging Text Message
// =============================================================================

export function MessagingTextMessage({
  content,
  className,
}: MessagingTextMessageProps) {
  const normalizedContent = content.trim();

  return (
    <div
      className={cn(
        'whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--foreground)]',
        className,
      )}
    >
      {normalizedContent || 'No text content available.'}
    </div>
  );
}

export default MessagingTextMessage;
