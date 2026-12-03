
// -----------------------------------------------------------------------------
// sisiMove Admin — Session Location
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Present the optional Session city and country code.
// - Avoid geolocation lookups or inferred location.
// - Handle missing location fields.
//
// -----------------------------------------------------------------------------

export interface SessionLocationProps {
  readonly city?: string;
  readonly countryCode?: string;
  readonly emptyLabel?: string;
  readonly className?: string;
}

export function SessionLocation({
  city,
  countryCode,
  emptyLabel = 'Location unavailable',
  className,
}: SessionLocationProps) {
  const location = [
    city?.trim(),
    countryCode?.trim(),
  ].filter(Boolean);

  return (
    <span
      className={[
        'text-sm',
        location.length > 0
          ? 'text-[var(--foreground-secondary)]'
          : 'text-[var(--foreground-muted)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {location.length > 0
        ? location.join(', ')
        : emptyLabel}
    </span>
  );
}

export default SessionLocation;
