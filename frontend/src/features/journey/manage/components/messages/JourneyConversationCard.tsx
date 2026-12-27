
'use client';

import type { ReactNode } from 'react';

export interface JourneyConversationCardProps {
  readonly conversationPublicId: string;
  readonly children: ReactNode;
  readonly isSelected?: boolean;
  readonly disabled?: boolean;
  readonly onSelect: (conversationPublicId: string) => void;
  readonly className?: string;
}

export function JourneyConversationCard({
  conversationPublicId,
  children,
  isSelected = false,
  disabled = false,
  onSelect,
  className,
}: JourneyConversationCardProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={isSelected}
      onClick={() => onSelect(conversationPublicId)}
      className={[
        'w-full rounded-xl border p-4 text-left',
        'transition-colors duration-150',
        'focus-visible:outline-none focus-visible:ring-2',
        'focus-visible:ring-ring focus-visible:ring-offset-2',
        isSelected
          ? 'border-primary bg-primary/5'
          : 'border-border bg-card hover:bg-muted/50',
        disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </button>
  );
}
