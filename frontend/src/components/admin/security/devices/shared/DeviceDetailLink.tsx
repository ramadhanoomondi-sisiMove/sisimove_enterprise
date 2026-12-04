import Link from 'next/link';
import type { ReactNode } from 'react';

export interface DeviceDetailLinkProps {
  readonly href: string;
  readonly children?: ReactNode;
  readonly className?: string;
}

export function DeviceDetailLink({
  href,
  children = 'View device',
  className,
}: DeviceDetailLinkProps) {
  return (
    <Link
      href={href}
      className={[
        'inline-flex',
        'items-center',
        'gap-1.5',
        'text-sm',
        'font-medium',
        'text-[var(--brand)]',
        'transition-colors',
        'hover:text-[var(--brand-hover)]',
        'focus-visible:outline-2',
        'focus-visible:outline-[var(--brand)]',
        'focus-visible:outline-offset-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      <span>{children}</span>

      <svg
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <path d="M4 10h12M10 4l6 6-6 6" />
      </svg>
    </Link>
  );
}