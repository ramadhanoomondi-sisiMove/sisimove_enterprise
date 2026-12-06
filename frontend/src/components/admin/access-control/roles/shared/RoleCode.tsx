export interface RoleCodeProps {
  readonly code: string;
  readonly className?: string;
}

export function RoleCode({
  code,
  className,
}: RoleCodeProps) {
  return (
    <code
      className={[
        'inline-flex',
        'w-fit',
        'rounded-[var(--radius-sm)]',
        'bg-[var(--background-muted)]',
        'px-2',
        'py-1',
        'font-mono',
        'text-xs',
        'font-medium',
        'text-[var(--foreground-secondary)]',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {code}
    </code>
  );
}