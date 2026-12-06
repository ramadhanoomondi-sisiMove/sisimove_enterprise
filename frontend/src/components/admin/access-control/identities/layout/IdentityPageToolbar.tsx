
import type {
  HTMLAttributes,
  ReactNode,
} from 'react';

interface IdentityPageToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  readonly children?: ReactNode;
  readonly actions?: ReactNode;
}

export function IdentityPageToolbar({
  children,
  actions,
  className,
  ...props
}: IdentityPageToolbarProps) {
  return (
    <div
      {...props}
      className={[
        'flex',
        'flex-col',
        'gap-3',
        'rounded-[var(--radius-lg)]',
        'border',
        'border-[var(--border)]',
        'bg-[var(--surface)]',
        'p-3',
        'sm:p-4',
        'lg:flex-row',
        'lg:items-center',
        'lg:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children && (
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
          {children}
        </div>
      )}

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}

export default IdentityPageToolbar;
