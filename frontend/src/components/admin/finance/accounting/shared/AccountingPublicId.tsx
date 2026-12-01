
export interface AccountingPublicIdProps {
  readonly publicId: string;
  readonly prefixLength?: number;
  readonly suffixLength?: number;
  readonly truncate?: boolean;
  readonly className?: string;
}

export function AccountingPublicId({
  publicId,
  prefixLength = 8,
  suffixLength = 6,
  truncate = true,
  className,
}: AccountingPublicIdProps) {
  const normalizedId = publicId.trim();

  const shouldTruncate =
    truncate &&
    normalizedId.length > prefixLength + suffixLength + 3;

  const displayValue = shouldTruncate
    ? `${normalizedId.slice(0, prefixLength)}...${normalizedId.slice(-suffixLength)}`
    : normalizedId;

  return (
    <span
      className={[
        'font-mono text-xs text-[var(--foreground-secondary)]',
        className,
      ].filter(Boolean).join(' ')}
      title={normalizedId}
    >
      {displayValue}
    </span>
  );
}
