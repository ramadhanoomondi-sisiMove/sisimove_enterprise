import { DeviceDate } from './DeviceDate';

export interface DeviceLastSeenProps {
  readonly lastSeenAt?: Date | string | null;
  readonly className?: string;
}

export function DeviceLastSeen({
  lastSeenAt,
  className,
}: DeviceLastSeenProps) {
  return (
    <DeviceDate
      value={lastSeenAt}
      fallback="Never recorded"
      className={className}
    />
  );
}