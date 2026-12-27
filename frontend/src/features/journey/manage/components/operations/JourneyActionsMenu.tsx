
'use client';

import { useEffect, useId, useState } from 'react';
import {
  ChevronDown,
  CheckCircle2,
  CirclePlay,
  Edit3,
  Globe,
  XCircle,
} from 'lucide-react';

import { cn } from '@/foundation/utils/cn';

import type { ProviderJourneyCapabilities } from '../../models/provider-journey-capabilities.model';

export interface JourneyActionsMenuProps {
  readonly capabilities: ProviderJourneyCapabilities;
  readonly onEdit?: () => void;
  readonly onPublish?: () => void;
  readonly onStart?: () => void;
  readonly onRequestCompletion?: () => void;
  readonly onComplete?: () => void;
  readonly onCancel?: () => void;
  readonly isLoading?: boolean;
  readonly disabled?: boolean;
  readonly className?: string;
}

const menuItemClass = cn(
  'flex w-full items-center gap-3 rounded-md px-3 py-2',
  'text-left text-sm font-medium text-foreground',
  'transition-colors hover:bg-muted',
  'focus-visible:outline-none focus-visible:ring-2',
  'focus-visible:ring-ring',
  'disabled:pointer-events-none disabled:opacity-50',
);

export function JourneyActionsMenu({
  capabilities,
  onEdit,
  onPublish,
  onStart,
  onRequestCompletion,
  onComplete,
  onCancel,
  isLoading = false,
  disabled = false,
  className,
}: JourneyActionsMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleAction = (callback?: () => void) => {
    if (isLoading || disabled || !callback) {
      return;
    }

    closeMenu();
    callback();
  };

  const hasActions =
    (capabilities.canEdit && Boolean(onEdit)) ||
    (capabilities.canPublish && Boolean(onPublish)) ||
    (capabilities.canStart && Boolean(onStart)) ||
    (capabilities.canRequestCompletion &&
      Boolean(onRequestCompletion)) ||
    (capabilities.canComplete && Boolean(onComplete)) ||
    (capabilities.canCancel && Boolean(onCancel));

  if (!hasActions) {
    return null;
  }

  return (
    <div className={cn('relative inline-block', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        disabled={disabled || isLoading}
        onClick={() => setIsOpen((current) => !current)}
        className={cn(
          'inline-flex h-9 items-center justify-center gap-2',
          'rounded-md border border-input bg-background px-3',
          'text-sm font-medium text-foreground transition-colors',
          'hover:bg-muted focus-visible:outline-none',
          'focus-visible:ring-2 focus-visible:ring-ring',
          'disabled:pointer-events-none disabled:opacity-50',
        )}
      >
        Actions

        <ChevronDown
          aria-hidden="true"
          className={cn(
            'h-4 w-4 transition-transform',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close journey actions menu"
            tabIndex={-1}
            onClick={closeMenu}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div
            id={menuId}
            role="menu"
            aria-label="Journey actions"
            className={cn(
              'absolute right-0 z-50 mt-2 w-60',
              'rounded-lg border border-border',
              'bg-popover p-1 shadow-lg',
            )}
          >
            {capabilities.canEdit && onEdit && (
              <button
                type="button"
                role="menuitem"
                disabled={isLoading}
                onClick={() => handleAction(onEdit)}
                className={menuItemClass}
              >
                <Edit3
                  aria-hidden="true"
                  className="h-4 w-4"
                />
                Edit journey
              </button>
            )}

            {capabilities.canPublish && onPublish && (
              <button
                type="button"
                role="menuitem"
                disabled={isLoading}
                onClick={() => handleAction(onPublish)}
                className={menuItemClass}
              >
                <Globe
                  aria-hidden="true"
                  className="h-4 w-4"
                />
                Publish journey
              </button>
            )}

            {capabilities.canStart && onStart && (
              <button
                type="button"
                role="menuitem"
                disabled={isLoading}
                onClick={() => handleAction(onStart)}
                className={menuItemClass}
              >
                <CirclePlay
                  aria-hidden="true"
                  className="h-4 w-4"
                />
                Start journey
              </button>
            )}

            {capabilities.canRequestCompletion &&
              onRequestCompletion && (
                <button
                  type="button"
                  role="menuitem"
                  disabled={isLoading}
                  onClick={() =>
                    handleAction(onRequestCompletion)
                  }
                  className={menuItemClass}
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4"
                  />
                  Request completion
                </button>
              )}

            {capabilities.canComplete && onComplete && (
              <button
                type="button"
                role="menuitem"
                disabled={isLoading}
                onClick={() => handleAction(onComplete)}
                className={menuItemClass}
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="h-4 w-4"
                />
                Confirm completion
              </button>
            )}

            {capabilities.canCancel && onCancel && (
              <>
                <div
                  role="separator"
                  className="my-1 border-t border-border"
                />

                <button
                  type="button"
                  role="menuitem"
                  disabled={isLoading}
                  onClick={() => handleAction(onCancel)}
                  className={cn(
                    menuItemClass,
                    'text-destructive hover:bg-destructive/10',
                  )}
                >
                  <XCircle
                    aria-hidden="true"
                    className="h-4 w-4"
                  />
                  Cancel journey
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}
