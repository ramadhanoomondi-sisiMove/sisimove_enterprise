
'use client';

// -----------------------------------------------------------------------------
// sisiMove — Admin Support Message Item
// -----------------------------------------------------------------------------
//
// Displays an individual message within a support case conversation.
//
// Responsibilities:
//
// - Display the sender's member public ID.
// - Display the message type.
// - Display message content.
// - Display attachment references when available.
// - Display sent and edited timestamps.
// - Indicate edited and deleted messages.
// - Support optional parent-provided message actions.
//
// This component is presentational and does not perform API requests
// or mutate message records.
//
// -----------------------------------------------------------------------------

import type { ReactNode } from 'react';

import {
  File,
  MessageSquare,
  Paperclip,
  UserRound,
} from 'lucide-react';

import { Card } from '@/components/ui';

import type {
  AdminSupportMessage,
} from '@/features/admin/communications/support';

import { formatAdminSupportDateTime } from '@/features/admin/communications/support/utils';

// =============================================================================
// Types
// =============================================================================

export interface AdminSupportMessageItemProps {
  /** Message record to display. */
  message: AdminSupportMessage;

  /** Optional message-specific actions. */
  actions?: ReactNode;

  /** Additional container classes. */
  className?: string;
}

// =============================================================================
// Helpers
// =============================================================================

function formatMessageType(type: string): string {
  return type
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

// =============================================================================
// Component
// =============================================================================

export function AdminSupportMessageItem({
  message,
  actions,
  className,
}: AdminSupportMessageItemProps) {
  // ---------------------------------------------------------------------------
  // Derived State
  // ---------------------------------------------------------------------------

  const isDeleted = message.isDeleted;
  const isEdited = message.isEdited;

  const messageTypeLabel = formatMessageType(message.type);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <Card className={className}>
      <article className="flex flex-col gap-4">
        {/* ------------------------------------------------------------------ */}
        {/* Message Header                                                     */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <UserRound
              className="h-4 w-4"
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="break-all text-sm font-semibold text-slate-900 dark:text-slate-100">
              {message.senderPublicId}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <MessageSquare
                  className="h-3 w-3"
                  aria-hidden="true"
                />

                {messageTypeLabel}
              </span>

              {isEdited && !isDeleted ? (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Edited
                </span>
              ) : null}

              {isDeleted ? (
                <span className="text-xs font-medium text-red-600 dark:text-red-400">
                  Deleted
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Message Content                                                    */}
        {/* ------------------------------------------------------------------ */}

        <div className="pl-12">
          {isDeleted ? (
            <p className="text-sm italic text-slate-500 dark:text-slate-400">
              This message has been deleted.
            </p>
          ) : (
            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700 dark:text-slate-300">
              {message.content}
            </p>
          )}

          {/* Attachment Reference */}

          {message.assetId && !isDeleted ? (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
              <Paperclip
                className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />

              <File
                className="h-4 w-4 shrink-0 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />

              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Attachment
                </p>

                <p className="break-all text-xs text-slate-500 dark:text-slate-400">
                  {message.assetId}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* Message Metadata                                                   */}
        {/* ------------------------------------------------------------------ */}

        <div className="flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <time dateTime={message.sentAt.toISOString()}>
              Sent {formatAdminSupportDateTime(message.sentAt)}
            </time>

            {message.editedAt ? (
              <time dateTime={message.editedAt.toISOString()}>
                Updated {formatAdminSupportDateTime(message.editedAt)}
              </time>
            ) : null}
          </div>

          {/* Optional Actions */}

          {actions && !isDeleted ? (
            <div className="flex flex-wrap items-center justify-end gap-2">
              {actions}
            </div>
          ) : null}
        </div>
      </article>
    </Card>
  );
}

export default AdminSupportMessageItem;
