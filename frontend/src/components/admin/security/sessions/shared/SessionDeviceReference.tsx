
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Device Reference
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the optional Device public identifier.
// - Handle Sessions without an associated Device.
// - Avoid resolving Device records or inventing Device metadata.
//
// -----------------------------------------------------------------------------

import {
  SessionPublicId,
} from './SessionPublicId';

export interface SessionDeviceReferenceProps {
  readonly devicePublicId?: string;
  readonly emptyLabel?: string;
  readonly className?: string;
}

export function SessionDeviceReference({
  devicePublicId,
  emptyLabel = 'No device reference',
  className,
}: SessionDeviceReferenceProps) {
  if (!devicePublicId) {
    return (
      <span
        className={[
          'text-sm',
          'text-[var(--foreground-muted)]',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {emptyLabel}
      </span>
    );
  }

  return (
    <SessionPublicId
      publicId={devicePublicId}
      className={className}
    />
  );
}

export default SessionDeviceReference;
