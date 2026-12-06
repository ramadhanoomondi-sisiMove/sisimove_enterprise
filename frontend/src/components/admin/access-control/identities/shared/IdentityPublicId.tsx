
interface IdentityPublicIdProps {
  readonly publicId: string;
  readonly truncate?: boolean;
}

export function IdentityPublicId({
  publicId,
  truncate = false,
}: IdentityPublicIdProps) {
  return (
    <code
      title={publicId}
      className={[
        'font-mono',
        'text-xs',
        'text-[var(--foreground-secondary)]',
        truncate ? 'block max-w-48 truncate' : 'break-all',
      ].join(' ')}
    >
      {publicId}
    </code>
  );
}
