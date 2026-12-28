
'use client';

import { useId, useRef } from 'react';
import type {
  ChangeEvent,
  InputHTMLAttributes,
} from 'react';

import { Button } from '@/components/ui/button';

export interface JourneyMessageAttachmentButtonProps {
  readonly accept?: InputHTMLAttributes<HTMLInputElement>['accept'];
  readonly multiple?: boolean;
  readonly disabled?: boolean;
  readonly onFilesSelected: (files: File[]) => void;
}

export function JourneyMessageAttachmentButton({
  accept,
  multiple = false,
  disabled = false,
  onFilesSelected,
}: JourneyMessageAttachmentButtonProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const files = Array.from(event.currentTarget.files ?? []);

    if (files.length > 0) {
      onFilesSelected(files);
    }

    // Allow selecting the same file again.
    event.currentTarget.value = '';
  }

  return (
    <>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={handleFileChange}
        className="sr-only"
        tabIndex={-1}
      />

      <Button
        type="button"
        variant="outline"
        size="md"
        disabled={disabled}
        aria-label="Attach file"
        onClick={() => inputRef.current?.click()}
      >
        Attach
      </Button>
    </>
  );
}

export default JourneyMessageAttachmentButton;
