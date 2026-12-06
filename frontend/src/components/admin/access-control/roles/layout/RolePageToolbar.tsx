import type { ReactNode } from 'react';


export interface RolePageToolbarProps {
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly className?: string;
}

export function RolePageToolbar({
  leading,
  trailing,
  className,
}: RolePageToolbarProps) {
  return (
    <div
      className={[
        'flex',
        'flex-col',
        'gap-3',
        'sm:flex-row',
        'sm:items-center',
        'sm:justify-between',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-3">
        {leading}
      </div>

      {trailing && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {trailing}
        </div>
      )}
    </div>
  );
}