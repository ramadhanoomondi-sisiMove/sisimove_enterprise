export interface RoleNameProps {
  readonly name: string;
  readonly description?: string;
  readonly className?: string;
}

export function RoleName({
  name,
  description,
  className,
}: RoleNameProps) {
  return (
    <div className={['min-w-0', className].filter(Boolean).join(' ')}>
      <p className="truncate text-sm font-semibold text-[var(--foreground)]">
        {name}
      </p>

      {description && (
        <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-[var(--foreground-muted)]">
          {description}
        </p>
      )}
    </div>
  );
}