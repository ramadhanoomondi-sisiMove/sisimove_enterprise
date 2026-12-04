import { AdminDeviceType } from '@/features/admin/security/devices';

export interface DeviceTypeIconProps {
  readonly deviceType: AdminDeviceType;
  readonly className?: string;
  readonly title?: string;
}

const DEVICE_TYPE_LABELS: Record<AdminDeviceType, string> = {
  [AdminDeviceType.WEB]: 'Web device',
  [AdminDeviceType.MOBILE]: 'Mobile device',
  [AdminDeviceType.TABLET]: 'Tablet',
  [AdminDeviceType.DESKTOP]: 'Desktop',
  [AdminDeviceType.UNKNOWN]: 'Unknown device',
};

function DeviceGlyph({
  type,
}: {
  readonly type: AdminDeviceType;
}) {
  switch (type) {
    case AdminDeviceType.WEB:
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </>
      );

    case AdminDeviceType.MOBILE:
      return (
        <>
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M10 18h4" />
        </>
      );

    case AdminDeviceType.TABLET:
      return (
        <>
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M11 18h2" />
        </>
      );

    case AdminDeviceType.DESKTOP:
      return (
        <>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </>
      );

    default:
      return (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-1.1 1-2 1.2-2 3" />
          <path d="M12 17h.01" />
        </>
      );
  }
}

export function DeviceTypeIcon({
  deviceType,
  className,
  title,
}: DeviceTypeIconProps) {
  const label = title ?? DEVICE_TYPE_LABELS[deviceType];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
      className={[
        'h-5',
        'w-5',
        'shrink-0',
        'text-[var(--foreground-muted)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <DeviceGlyph type={deviceType} />
    </svg>
  );
}