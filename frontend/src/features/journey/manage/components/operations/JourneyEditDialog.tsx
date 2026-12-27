
'use client';

import {
  useId,
  type FormEvent,
  type ReactNode,
} from 'react';

import { Dialog } from '@/components/ui/dialog';

export interface JourneyEditDialogProps {
  readonly open: boolean;
  readonly children: ReactNode;
  readonly onSubmit: () => void;
  readonly onClose: () => void;
  readonly isSaving?: boolean;
  readonly title?: string;
  readonly description?: string;
  readonly submitLabel?: string;
}

export function JourneyEditDialog({
  open,
  children,
  onSubmit,
  onClose,
  isSaving = false,
  title = 'Edit journey',
  description = 'Update the journey details.',
  submitLabel = 'Save changes',
}: JourneyEditDialogProps) {
  const formId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSaving) {
      return;
    }

    onSubmit();
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && !isSaving) {
      onClose();
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
      title={title}
      description={description}
      size="lg"
      closeOnBackdropClick={!isSaving}
      closeOnEscape={!isSaving}
      showCloseButton={!isSaving}
      footer={
        <>
          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            className={[
              'inline-flex items-center justify-center',
              'rounded-md border border-[var(--border)]',
              'px-4 py-2 text-sm font-medium',
              'text-[var(--foreground)]',
              'transition-colors',
              'hover:bg-[var(--background-subtle)]',
              'focus-visible:outline-2',
              'focus-visible:outline-[var(--brand)]',
              'focus-visible:outline-offset-2',
              'disabled:pointer-events-none disabled:opacity-50',
            ].join(' ')}
          >
            Cancel
          </button>

          <button
            type="submit"
            form={formId}
            disabled={isSaving}
            aria-busy={isSaving}
            className={[
              'inline-flex items-center justify-center',
              'rounded-md bg-[var(--brand)]',
              'px-4 py-2 text-sm font-medium',
              'text-white transition-colors',
              'hover:opacity-90',
              'focus-visible:outline-2',
              'focus-visible:outline-[var(--brand)]',
              'focus-visible:outline-offset-2',
              'disabled:pointer-events-none disabled:opacity-50',
            ].join(' ')}
          >
            {isSaving ? 'Saving…' : submitLabel}
          </button>
        </>
      }
    >
      <form
        id={formId}
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {children}
      </form>
    </Dialog>
  );
}
