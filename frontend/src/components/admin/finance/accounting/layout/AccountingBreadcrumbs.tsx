
import Link from 'next/link';

export interface AccountingBreadcrumbItem {
  readonly label: string;
  readonly href?: string;
}

export interface AccountingBreadcrumbsProps {
  readonly items: readonly AccountingBreadcrumbItem[];
  readonly ariaLabel?: string;
  readonly className?: string;
}

export function AccountingBreadcrumbs({
  items,
  ariaLabel = 'Breadcrumb',
  className,
}: AccountingBreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={className}
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isLinked = Boolean(item.href) && !isLast;

          return (
            <li
              key={`${item.label}-${index}`}
              className="inline-flex min-w-0 items-center gap-2"
            >
              {isLinked ? (
                <Link
                  href={item.href!}
                  className="truncate text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground)] focus-visible:rounded-sm"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={[
                    'truncate',
                    isLast
                      ? 'font-medium text-[var(--foreground)]'
                      : 'text-[var(--foreground-muted)]',
                  ].join(' ')}
                >
                  {item.label}
                </span>
              )}

              {!isLast && (
                <span
                  aria-hidden="true"
                  className="shrink-0 text-[var(--foreground-subtle)]"
                >
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
