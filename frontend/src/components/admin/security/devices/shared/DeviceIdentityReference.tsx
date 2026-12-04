export interface DeviceIdentityReferenceProps {
  readonly identityPublicId: string;
  readonly className?: string;
}

export function DeviceIdentityReference({
  identityPublicId,
  className,
}: DeviceIdentityReferenceProps) {
  const value = identityPublicId.trim();

  if (!value) {
    return (
      <span className={className}>
        —
      </span>
    );
  }

  return (
    <span
      title={value}
      className={[
        'inline-block',
        'max-w-full',
        'truncate',
        'font-mono',
        'text-xs',
        'text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      {value}
    </span>
  );
}