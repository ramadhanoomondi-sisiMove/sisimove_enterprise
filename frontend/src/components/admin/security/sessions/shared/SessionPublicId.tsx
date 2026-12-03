
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Public ID
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present a Session public identifier.
// - Preserve the complete identifier for inspection.
// - Provide compact monospace presentation.
//
// -----------------------------------------------------------------------------

export interface SessionPublicIdProps {
  readonly publicId: string;
  readonly truncate?: boolean;
  readonly className?: string;
}

export function SessionPublicId({
  publicId,
  truncate = true,
  className,
}: SessionPublicIdProps) {
  return (
    <code
      title={publicId}
      className={[
        'font-mono',
        'text-xs',
        'text-[var(--foreground-secondary)]',
        truncate ? 'block max-w-full truncate' : 'break-all',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {publicId}
    </code>
  );
}

export default SessionPublicId;
