export interface DeviceOperatingSystemProps {
  readonly operatingSystem?: string | null;
  readonly version?: string | null;
  readonly fallback?: string;
  readonly className?: string;
}

export function DeviceOperatingSystem({
  operatingSystem,
  version,
  fallback = '—',
  className,
}: DeviceOperatingSystemProps) {
  const name = operatingSystem?.trim();
  const resolvedVersion = version?.trim();

  const value = [
    name,
    resolvedVersion,
  ].filter(Boolean).join(' ');

  return (
    <span className={className}>
      {value || fallback}
    </span>
  );
}