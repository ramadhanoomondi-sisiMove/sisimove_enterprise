export interface DevicePublicIdProps {
  readonly publicId: string;
  readonly className?: string;
}

export function DevicePublicId({
  publicId,
  className,
}: DevicePublicIdProps) {
  const value = publicId.trim();

  if (!value) {
    return (
      <span className={className}>
        —
      </span>
    );
  }

  return (
    <code
      title={value}
      className={[
        'inline-block',
        'max-w-full',
        'truncate',
        'rounded-[var(--radius-sm)]',
        'bg-[var(--background-muted)]',
        'px-2',
        'py-1',
        'font-mono',
        'text-xs',
        'text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {value}
    </code>
  );
}