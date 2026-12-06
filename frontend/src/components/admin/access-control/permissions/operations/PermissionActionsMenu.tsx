export interface PermissionActionsMenuProps {
  onActivate?: () => void;
  onDeactivate?: () => void;
  isActive: boolean;
  disabled?: boolean;
}

export function PermissionActionsMenu({
  onActivate,
  onDeactivate,
  isActive,
  disabled = false,
}: PermissionActionsMenuProps) {
  return (
    <details className="relative inline-block">
      <summary
        aria-label="Permission actions"
        className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] text-[var(--foreground-secondary)] hover:bg-[var(--background-subtle)] [&::-webkit-details-marker]:hidden"
      >
        <span aria-hidden="true">⋮</span>
      </summary>

      <div className="absolute right-0 z-20 mt-2 min-w-44 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-1 shadow-[var(--shadow-md)]">
        {isActive ? (
          <button
            type="button"
            disabled={disabled || !onDeactivate}
            onClick={onDeactivate}
            className="block w-full rounded px-3 py-2 text-left text-sm text-[var(--danger)] hover:bg-[var(--background-subtle)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Deactivate permission
          </button>
        ) : (
          <button
            type="button"
            disabled={disabled || !onActivate}
            onClick={onActivate}
            className="block w-full rounded px-3 py-2 text-left text-sm text-[var(--success)] hover:bg-[var(--background-subtle)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Activate permission
          </button>
        )}
      </div>
    </details>
  );
}