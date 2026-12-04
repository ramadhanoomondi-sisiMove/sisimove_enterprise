export interface DeviceBrowserProps {
  readonly browser?: string | null;
  readonly version?: string | null;
  readonly fallback?: string;
  readonly className?: string;
}

export function DeviceBrowser({
  browser,
  version,
  fallback = '—',
  className,
}: DeviceBrowserProps) {
  const name = browser?.trim();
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