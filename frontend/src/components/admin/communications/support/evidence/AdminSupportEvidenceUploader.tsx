
/* -----------------------------------------------------------------------------
 * sisiMove — Admin Support Evidence Uploader
 * -----------------------------------------------------------------------------
 *
 * Provides the file-selection interface for support case evidence.
 *
 * Responsibilities:
 *
 * - Allow support staff to select evidence files.
 * - Support single-file and multiple-file selection.
 * - Enforce configurable file-size limits.
 * - Enforce configurable file-count limits.
 * - Display selected file names and sizes.
 * - Report selected files to the parent component.
 * - Display file-selection validation errors.
 *
 * The parent component owns:
 * - Asset upload operations.
 * - Asset storage integration.
 * - Evidence record creation.
 * - Upload progress and API errors.
 * - Permission checks.
 *
 * -----------------------------------------------------------------------------
 */

'use client';

import { useRef, useState } from 'react';

import {
  File,
  FilePlus2,
  Upload,
  X,
} from 'lucide-react';

import { Button } from '@/components/ui';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportEvidenceUploaderProps {
  /** Callback invoked when files are selected. */
  onFilesSelected: (files: File[]) => void;

  /** Whether file selection is disabled. */
  disabled?: boolean;

  /** Whether an upload operation is in progress. */
  isUploading?: boolean;

  /** Whether multiple files may be selected. */
  multiple?: boolean;

  /** Maximum number of files allowed in one selection. */
  maxFiles?: number;

  /** Maximum permitted file size in bytes. */
  maxFileSize?: number;

  /** Accepted file types, following the native input accept syntax. */
  accept?: string;

  /** Optional additional CSS classes. */
  className?: string;
}

// =============================================================================
// Constants
// =============================================================================

const DEFAULT_MAX_FILES = 5;

const DEFAULT_MAX_FILE_SIZE = 10 * 1024 * 1024;

// =============================================================================
// Helpers
// =============================================================================

function formatFileSize(size: number): string {
  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportEvidenceUploader({
  onFilesSelected,
  disabled = false,
  isUploading = false,
  multiple = true,
  maxFiles = DEFAULT_MAX_FILES,
  maxFileSize = DEFAULT_MAX_FILE_SIZE,
  accept,
  className,
}: AdminSupportEvidenceUploaderProps) {
  // ---------------------------------------------------------------------------
  // Refs
  // ---------------------------------------------------------------------------

  const inputRef = useRef<HTMLInputElement>(null);

  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [validationError, setValidationError] = useState<string | null>(null);

  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const isDisabled = disabled || isUploading;

  // ---------------------------------------------------------------------------
  // File Selection
  // ---------------------------------------------------------------------------

  const handleFileSelection = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);

    if (files.length === 0) {
      return;
    }

    setValidationError(null);

    if (!multiple && files.length > 1) {
      setValidationError('Select only one file.');
      input.value = '';
      return;
    }

    if (files.length > maxFiles) {
      setValidationError(
        `You can select a maximum of ${maxFiles} file(s) at a time.`,
      );
      input.value = '';
      return;
    }

    const oversizedFile = files.find(
      (file) => file.size > maxFileSize,
    );

    if (oversizedFile) {
      setValidationError(
        `${oversizedFile.name} exceeds the maximum file size of ${formatFileSize(maxFileSize)}.`,
      );
      input.value = '';
      return;
    }

    setSelectedFiles(files);
    onFilesSelected(files);

    // Allow the same file to be selected again later.
    input.value = '';
  };

  // ---------------------------------------------------------------------------
  // Remove Selected File
  // ---------------------------------------------------------------------------

  const handleRemoveFile = (index: number) => {
    const updatedFiles = selectedFiles.filter(
      (_, fileIndex) => fileIndex !== index,
    );

    setSelectedFiles(updatedFiles);
    setValidationError(null);
    onFilesSelected(updatedFiles);
  };

  // ---------------------------------------------------------------------------
  // Open File Picker
  // ---------------------------------------------------------------------------

  const handleOpenFilePicker = () => {
    if (isDisabled) {
      return;
    }

    inputRef.current?.click();
  };

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <section className={className}>
      <div className="space-y-4">
        {/* ----------------------------------------------------------------- */}
        {/* File Input                                                       */}
        {/* ----------------------------------------------------------------- */}

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={isDisabled}
          onChange={handleFileSelection}
          className="sr-only"
          aria-label="Select support evidence files"
        />

        {/* ----------------------------------------------------------------- */}
        {/* Selection Area                                                   */}
        {/* ----------------------------------------------------------------- */}

        <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-5 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[var(--background-muted)]">
            <Upload
              size={20}
              className="text-[var(--foreground-secondary)]"
              aria-hidden="true"
            />
          </div>

          <div className="mt-3 space-y-1">
            <p className="text-sm font-medium text-[var(--foreground)]">
              Attach evidence files
            </p>

            <p className="text-xs text-[var(--foreground-muted)]">
              Maximum {maxFiles} file(s), up to {formatFileSize(maxFileSize)} each.
            </p>
          </div>

          <div className="mt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isDisabled}
              onClick={handleOpenFilePicker}
              leadingIcon={
                <FilePlus2 size={15} aria-hidden="true" />
              }
            >
              Choose files
            </Button>
          </div>
        </div>

        {/* ----------------------------------------------------------------- */}
        {/* Validation Error                                                 */}
        {/* ----------------------------------------------------------------- */}

        {validationError && (
          <p
            role="alert"
            className="text-sm text-[var(--danger)]"
          >
            {validationError}
          </p>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Selected Files                                                   */}
        {/* ----------------------------------------------------------------- */}

        {selectedFiles.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--foreground)]">
              Selected files ({selectedFiles.length})
            </p>

            <ul className="space-y-2">
              {selectedFiles.map((file, index) => (
                <li
                  key={`${file.name}-${file.size}-${file.lastModified}`}
                  className="flex items-center justify-between gap-3 rounded-md border border-[var(--border)] p-3"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <File
                      size={17}
                      className="shrink-0 text-[var(--foreground-muted)]"
                      aria-hidden="true"
                    />

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[var(--foreground)]">
                        {file.name}
                      </p>

                      <p className="text-xs text-[var(--foreground-muted)]">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={isDisabled}
                    onClick={() => handleRemoveFile(index)}
                    aria-label={`Remove ${file.name}`}
                    leadingIcon={
                      <X size={15} aria-hidden="true" />
                    }
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* Upload State                                                     */}
        {/* ----------------------------------------------------------------- */}

        {isUploading && (
          <p
            role="status"
            className="text-sm text-[var(--foreground-muted)]"
          >
            Uploading evidence...
          </p>
        )}
      </div>
    </section>
  );
}
