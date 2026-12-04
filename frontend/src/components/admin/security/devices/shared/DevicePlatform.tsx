export interface DevicePlatformProps {
  readonly platform?: string | null;
  readonly fallback?: string;
  readonly className?: string;
}

export function DevicePlatform({
  platform,
  fallback = '—',
  className,
}: DevicePlatformProps) {
  const value = platform?.trim();

  return (
    <span className={className}>
      {value || fallback}
    </span>
  );
}