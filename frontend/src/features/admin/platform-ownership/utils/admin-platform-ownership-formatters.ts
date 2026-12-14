
/**
 * Formatting utilities for Admin Platform Ownership.
 */

const DEFAULT_LOCALE = 'en-KE';

/**
 * Format a date and time for administrative display.
 */
export function formatAdminPlatformOwnershipDateTime(
  value?: string | Date | null,
  locale = DEFAULT_LOCALE,
): string {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return 'Invalid date';

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

/**
 * Format a date without its time component.
 */
export function formatAdminPlatformOwnershipDate(
  value?: string | Date | null,
  locale = DEFAULT_LOCALE,
): string {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return 'Invalid date';

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
  }).format(date);
}

/**
 * Format a relative time description.
 */
export function formatAdminPlatformOwnershipRelativeTime(
  value?: string | Date | null,
  locale = DEFAULT_LOCALE,
  now = new Date(),
): string {
  if (!value) return '—';

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) return 'Invalid date';

  const seconds = Math.round((date.getTime() - now.getTime()) / 1000);
  const absSeconds = Math.abs(seconds);

  const units: Array<{
    unit: Intl.RelativeTimeFormatUnit;
    seconds: number;
  }> = [
    { unit: 'year', seconds: 31_536_000 },
    { unit: 'month', seconds: 2_592_000 },
    { unit: 'week', seconds: 604_800 },
    { unit: 'day', seconds: 86_400 },
    { unit: 'hour', seconds: 3_600 },
    { unit: 'minute', seconds: 60 },
    { unit: 'second', seconds: 1 },
  ];

  const selectedUnit =
    units.find((unit) => absSeconds >= unit.seconds) ?? units[units.length - 1];

  const amount = Math.round(seconds / selectedUnit.seconds);

  return new Intl.RelativeTimeFormat(locale, {
    numeric: 'auto',
  }).format(amount, selectedUnit.unit);
}

/**
 * Format an identity public ID for compact display.
 *
 * The full identifier should remain available in detail views and
 * copy actions.
 */
export function formatAdminPlatformOwnershipIdentityId(
  publicId?: string | null,
  visibleCharacters = 8,
): string {
  if (!publicId) return '—';

  const normalized = publicId.trim();

  if (!normalized) return '—';

  if (normalized.length <= visibleCharacters) return normalized;

  const safeLength = Math.max(1, Math.floor(visibleCharacters));

  return `${normalized.slice(0, safeLength)}…`;
}

/**
 * Format a numeric ownership version.
 */
export function formatAdminPlatformOwnershipVersion(
  version?: number | null,
): string {
  if (version === null || version === undefined || !Number.isFinite(version)) {
    return '—';
  }

  return `v${new Intl.NumberFormat(DEFAULT_LOCALE).format(version)}`;
}

/**
 * Format a count for administrative summaries.
 */
export function formatAdminPlatformOwnershipCount(
  count?: number | null,
  locale = DEFAULT_LOCALE,
): string {
  if (count === null || count === undefined || !Number.isFinite(count)) {
    return '—';
  }

  return new Intl.NumberFormat(locale).format(count);
}
