export interface RolePublicIdProps {
  readonly publicId: string;
  readonly className?: string;
}

export function RolePublicId({
  publicId,
  className,
}: RolePublicIdProps) {
  return (
    <span
      className={[
        'font-mono',
        'text-xs',
        'text-[var(--foreground-muted)]',
        'break-all',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {publicId}
    </span>
  );
}