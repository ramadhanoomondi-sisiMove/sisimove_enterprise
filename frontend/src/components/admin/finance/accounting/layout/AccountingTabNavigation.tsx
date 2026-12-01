
import Link from 'next/link';

export interface AccountingTabItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly count?: number;
}

export interface AccountingTabNavigationProps {
  readonly tabs: readonly AccountingTabItem[];
  readonly activeTabId: string;
  readonly ariaLabel?: string;
  readonly className?: string;
}

export function AccountingTabNavigation({
  tabs,
  activeTabId,
  ariaLabel = 'Accounting navigation',
  className,
}: AccountingTabNavigationProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={[
        'w-full overflow-x-auto',
        'border-b border-[var(--border)]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <ul className="flex min-w-max items-center gap-1">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;

          return (
            <li key={tab.id}>
              <Link
                href={tab.href}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'inline-flex min-h-11 items-center gap-2',
                  'border-b-2 px-3 text-sm font-medium',
                  'transition-colors',
                  isActive
                    ? 'border-[var(--brand)] text-[var(--brand)]'
                    : 'border-transparent text-[var(--foreground-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]',
                ].join(' ')}
              >
                <span>{tab.label}</span>

                {tab.count !== undefined && (
                  <span
                    className={[
                      'rounded-[var(--radius-full)] px-2 py-0.5',
                      'text-xs tabular-nums',
                      isActive
                        ? 'bg-[var(--brand-soft)] text-[var(--brand)]'
                        : 'bg-[var(--background-muted)] text-[var(--foreground-muted)]',
                    ].join(' ')}
                  >
                    {tab.count}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
