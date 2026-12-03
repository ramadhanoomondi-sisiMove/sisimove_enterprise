
'use client';

import { useState } from 'react';

import { Button } from '@/components/ui';

import {
  AdminSessionOperation,
  AdminSessionRevocationReason,
} from '@/features/admin/security/sessions/models/admin-session.enums';

import type {
  AdminSession,
} from '@/features/admin/security/sessions/models/admin-session.model';

import type {
  AdminSessionOperationFeedback,
} from '@/features/admin/security/sessions/models/admin-session-operations.model';

import {
  useAdminSessions,
} from '@/features/admin/security/sessions/hooks/useAdminSessions';

import {
  useAdminSessionFilters,
} from '@/features/admin/security/sessions/hooks/useAdminSessionFilters';

import {
  useAdminSessionOperations,
} from '@/features/admin/security/sessions/hooks/useAdminSessionOperations';

import {
  SessionExpireDialog,
  SessionOperationFeedback,
  SessionRevokeDialog,
} from '../operations';

import {
  SessionInlineAlert,
} from '../feedback';

import { SessionDirectoryHeader } from '@/components/admin/security/sessions/directory/SessionDirectoryHeader';
import { SessionFilterChips } from '@/components/admin/security/sessions/directory/SessionFilterChips';
import { SessionFilters } from '@/components/admin/security/sessions/directory/SessionFilters';
import { SessionPagination } from '@/components/admin/security/sessions/directory/SessionPagination';
import { SessionSearch } from '@/components/admin/security/sessions/directory/SessionSearch';
import { SessionTable } from '@/components/admin/security/sessions/directory/SessionTable';
import { SessionTableSkeleton } from '@/components/admin/security/sessions/directory/SessionTableSkeleton';

type ActiveDialog = 'revoke' | 'expire' | null;

const DEFAULT_PAGE_SIZE = 10;

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return 'The session operation could not be completed. Please try again.';
}

export function SessionDirectory() {
  // ---------------------------------------------------------------------------
  // Sessions query
  // ---------------------------------------------------------------------------

  const {
    sessions,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useAdminSessions();

  // ---------------------------------------------------------------------------
  // Client-side filters
  // ---------------------------------------------------------------------------

  const {
    filters,
    updateFilters,
    resetFilters,
    applyFilters,
  } = useAdminSessionFilters();

  // ---------------------------------------------------------------------------
  // Session operations
  // ---------------------------------------------------------------------------

  const {
    revokeSessionAsync,
    expireSessionAsync,
    isRevokingSession,
    isExpiringSession,
  } = useAdminSessionOperations();

  // ---------------------------------------------------------------------------
  // Directory state
  // ---------------------------------------------------------------------------

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [selectedSession, setSelectedSession] =
    useState<AdminSession | null>(null);

  const [activeDialog, setActiveDialog] =
    useState<ActiveDialog>(null);

  const [operationFeedback, setOperationFeedback] =
    useState<AdminSessionOperationFeedback | null>(null);

  // ---------------------------------------------------------------------------
  // Filtered and paginated records
  // ---------------------------------------------------------------------------

  const filteredSessions = applyFilters(sessions);

  const totalItems = filteredSessions.length;

  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / pageSize),
  );

  // Derive a valid page without synchronously updating state in an effect.
  const currentPage = Math.min(page, totalPages);

  const startIndex = (currentPage - 1) * pageSize;

  const paginatedSessions = filteredSessions.slice(
    startIndex,
    startIndex + pageSize,
  );

  // ---------------------------------------------------------------------------
  // Filter handlers
  // ---------------------------------------------------------------------------

  const handleFilterChange = (
    updates: Parameters<typeof updateFilters>[0],
  ) => {
    updateFilters(updates);
    setPage(1);
  };

  const handleResetFilters = () => {
    resetFilters();
    setPage(1);
  };

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  // ---------------------------------------------------------------------------
  // Dialog handlers
  // ---------------------------------------------------------------------------

  const closeOperationDialog = () => {
    if (isRevokingSession || isExpiringSession) {
      return;
    }

    setActiveDialog(null);
    setSelectedSession(null);
  };

  const openRevokeDialog = (session: AdminSession) => {
    setOperationFeedback(null);
    setSelectedSession(session);
    setActiveDialog('revoke');
  };

  const openExpireDialog = (session: AdminSession) => {
    setOperationFeedback(null);
    setSelectedSession(session);
    setActiveDialog('expire');
  };

  // ---------------------------------------------------------------------------
  // Revoke session
  // ---------------------------------------------------------------------------

  const handleRevokeSession = async (
    reason: AdminSessionRevocationReason,
  ) => {
    if (!selectedSession) {
      return;
    }

    try {
      await revokeSessionAsync({
        publicId: selectedSession.publicId,
        payload: {
          revokedAt: new Date().toISOString(),
          reason,
          causationId: crypto.randomUUID(),
        },
      });

      setOperationFeedback({
        state: 'success',
        operation: AdminSessionOperation.REVOKE,
        message: 'The session has been revoked successfully.',
      });

      setActiveDialog(null);
      setSelectedSession(null);
    } catch (operationError) {
      setOperationFeedback({
        state: 'error',
        operation: AdminSessionOperation.REVOKE,
        message: getErrorMessage(operationError),
      });
    }
  };

  // ---------------------------------------------------------------------------
  // Expire session
  // ---------------------------------------------------------------------------

  const handleExpireSession = async (
    referenceDate: string,
  ) => {
    if (!selectedSession) {
      return;
    }

    try {
      await expireSessionAsync({
        publicId: selectedSession.publicId,
        payload: {
          referenceDate,
          causationId: crypto.randomUUID(),
        },
      });

      setOperationFeedback({
        state: 'success',
        operation: AdminSessionOperation.EXPIRE,
        message: 'The session has been expired successfully.',
      });

      setActiveDialog(null);
      setSelectedSession(null);
    } catch (operationError) {
      setOperationFeedback({
        state: 'error',
        operation: AdminSessionOperation.EXPIRE,
        message: getErrorMessage(operationError),
      });
    }
  };

  // ---------------------------------------------------------------------------
  // Loading state
  // ---------------------------------------------------------------------------

  if (isLoading) {
    return <SessionTableSkeleton />;
  }

  // ---------------------------------------------------------------------------
  // Query error state
  // ---------------------------------------------------------------------------

  if (isError) {
    return (
      <SessionInlineAlert
        variant="danger"
        title="Unable to load sessions"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p>{getErrorMessage(error)}</p>

          <Button
            size="sm"
            variant="outline"
            onClick={() => void refetch()}
          >
            Retry
          </Button>
        </div>
      </SessionInlineAlert>
    );
  }

  // ---------------------------------------------------------------------------
  // Directory
  // ---------------------------------------------------------------------------

  return (
    <section className="space-y-5">
      <SessionDirectoryHeader
        totalItems={totalItems}
        isFetching={isFetching}
        onRefresh={() => void refetch()}
      />

      <div className="space-y-3">
        <SessionSearch
          value={filters.search}
          onChange={(search) =>
            handleFilterChange({ search })
          }
        />

        <SessionFilters
          filters={filters}
          onChange={handleFilterChange}
          onReset={handleResetFilters}
        />

        <SessionFilterChips
          filters={filters}
          onChange={handleFilterChange}
        />
      </div>

      {operationFeedback && (
        <SessionOperationFeedback
          feedback={operationFeedback}
          onDismiss={() => setOperationFeedback(null)}
        />
      )}

      <SessionTable
        sessions={paginatedSessions}
        onRevoke={openRevokeDialog}
        onExpire={openExpireDialog}
        actionsDisabled={isRevokingSession || isExpiringSession}
      />

      <SessionPagination
        page={currentPage}
        pageSize={pageSize}
        totalItems={totalItems}
        onPageChange={setPage}
        onPageSizeChange={handlePageSizeChange}
      />

      {selectedSession && activeDialog === 'revoke' && (
        <SessionRevokeDialog
          open
          session={selectedSession}
          isPending={isRevokingSession}
          onClose={closeOperationDialog}
          onConfirm={handleRevokeSession}
        />
      )}

      {selectedSession && activeDialog === 'expire' && (
        <SessionExpireDialog
          open
          session={selectedSession}
          isPending={isExpiringSession}
          onClose={closeOperationDialog}
          onConfirm={handleExpireSession}
        />
      )}
    </section>
  );
}
