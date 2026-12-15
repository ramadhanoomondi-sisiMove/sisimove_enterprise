
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Audit Event Actor
 * -----------------------------------------------------------------------------
 *
 * Responsibilities:
 * - Display the public identity reference associated with an event.
 * - Handle events without an identified actor.
 * - Avoid exposing or inventing personal identity information.
 * - Remain independent of identity API requests.
 *
 * -----------------------------------------------------------------------------
 */

import {
  cn,
} from '@/foundation/utils/cn';


// =============================================================================
// Props
// =============================================================================

export interface AdminAuditEventActorProps {
  readonly actorPublicId?: string | null;
  readonly className?: string;
}


// =============================================================================
// Component
// =============================================================================

export function AdminAuditEventActor({
  actorPublicId,
  className,
}: AdminAuditEventActorProps) {
  const publicId = actorPublicId?.trim();

  if (!publicId) {
    return (
      <span
        className={cn(
          'text-sm text-[var(--foreground-muted)]',
          className,
        )}
        aria-label="Actor not identified"
      >
        System / unidentified
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center',
        'font-mono text-xs text-[var(--foreground-secondary)]',
        className,
      )}
      title={publicId}
      aria-label={`Actor public identifier: ${publicId}`}
    >
      <span className="truncate">
        {publicId}
      </span>
    </span>
  );
}


// =============================================================================
// Default Export
// =============================================================================

export default AdminAuditEventActor;
