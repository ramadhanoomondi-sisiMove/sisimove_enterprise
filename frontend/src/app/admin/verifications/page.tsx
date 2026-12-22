
// -----------------------------------------------------------------------------
// sisiMove — Admin Verification Review Queue
// -----------------------------------------------------------------------------
//
// Responsibilities:
// - Load the verification review queue.
// - Display aggregate overview metrics.
// - Filter loaded records by search, aggregate status, verification level,
//   and evidence request status.
// - Display pending evidence review counts.
// - Navigate to an individual verification detail page.
// - Delegate API access to the existing query hook.
//
// Important:
// - Aggregate verification status and request status are separate filters.
// - A verification matches a request-status filter when at least one
//   owned request has the selected status.
// - Search includes verification, identity and evidence request identifiers.
// - Filtering is performed against records returned by the existing hook.
// - This page performs no verification mutations.
//
// -----------------------------------------------------------------------------

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { ADMIN_ROUTES } from "@/foundation/routing/admin-routes";

import {
  VerificationFilterBar,
  VerificationOverviewCards,
  VerificationQueueTable,
  VerificationQueueToolbar,
  type VerificationLevelFilter,
  type VerificationRequestStatusFilter,
  type VerificationStatusFilter,
} from "@/components/admin/verifications/queue";

import { useVerifications } from "@/features/admin/verifications/hooks/use-verifications";

import type {
  VerificationApiResponse,
} from "@/features/admin/verifications/types/verification-api.types";

// -----------------------------------------------------------------------------
// Page
// -----------------------------------------------------------------------------

export default function VerificationQueuePage() {
  const router = useRouter();

  // ---------------------------------------------------------------------------
  // Query
  // ---------------------------------------------------------------------------

  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useVerifications();

  // ---------------------------------------------------------------------------
  // Filter state
  // ---------------------------------------------------------------------------

  const [search, setSearch] = useState("");

  const [status, setStatus] =
    useState<VerificationStatusFilter>("ALL");

  const [level, setLevel] =
    useState<VerificationLevelFilter>("ALL");

  const [requestStatus, setRequestStatus] =
    useState<VerificationRequestStatusFilter>("ALL");

  // ---------------------------------------------------------------------------
  // Verification records
  // ---------------------------------------------------------------------------

  const verifications = useMemo<VerificationApiResponse[]>(
    () => data ?? [],
    [data],
  );

  // ---------------------------------------------------------------------------
  // Filtering
  // ---------------------------------------------------------------------------

  const filteredVerifications = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return verifications.filter((verification) => {
      // -----------------------------------------------------------------------
      // Search
      // -----------------------------------------------------------------------

      const matchesSearch =
        normalizedSearch.length === 0 ||
        verification.publicId
          .toLowerCase()
          .includes(normalizedSearch) ||
        verification.identityPublicId
          .toLowerCase()
          .includes(normalizedSearch) ||
        verification.requests.some(
          (request) =>
            request.publicId
              .toLowerCase()
              .includes(normalizedSearch) ||
            request.assetPublicId
              .toLowerCase()
              .includes(normalizedSearch) ||
            request.type
              .toLowerCase()
              .includes(normalizedSearch),
        );

      // -----------------------------------------------------------------------
      // Aggregate verification status
      // -----------------------------------------------------------------------

      const matchesStatus =
        status === "ALL" ||
        verification.status === status;

      // -----------------------------------------------------------------------
      // Aggregate verification level
      // -----------------------------------------------------------------------

      const matchesLevel =
        level === "ALL" ||
        verification.level === level;

      // -----------------------------------------------------------------------
      // Evidence request status
      // -----------------------------------------------------------------------

      const matchesRequestStatus =
        requestStatus === "ALL" ||
        verification.requests.some(
          (request) => request.status === requestStatus,
        );

      return (
        matchesSearch &&
        matchesStatus &&
        matchesLevel &&
        matchesRequestStatus
      );
    });
  }, [
    verifications,
    search,
    status,
    level,
    requestStatus,
  ]);

  // ---------------------------------------------------------------------------
  // Pending evidence review count
  // ---------------------------------------------------------------------------

  /**
   * Counts individual pending evidence requests belonging to the
   * currently filtered verification records.
   *
   * This is a request count, not an aggregate verification count.
   */
  const pendingRequestCount = useMemo(
    () =>
      filteredVerifications.reduce(
        (total, verification) =>
          total +
          verification.requests.filter(
            (request) => request.status === "PENDING",
          ).length,
        0,
      ),
    [filteredVerifications],
  );

  // ---------------------------------------------------------------------------
  // Filter reset
  // ---------------------------------------------------------------------------

  function resetFilters(): void {
    setSearch("");
    setStatus("ALL");
    setLevel("ALL");
    setRequestStatus("ALL");
  }

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  function openVerification(
    verification: VerificationApiResponse,
  ): void {
    router.push(
      ADMIN_ROUTES.VERIFICATION(verification.publicId),
    );
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <main className="mx-auto w-full max-w-screen-2xl space-y-6 p-4 sm:p-6 lg:p-8">

      {/* --------------------------------------------------------------------- */}
      {/* Queue toolbar */}
      {/* --------------------------------------------------------------------- */}

      <VerificationQueueToolbar
        resultCount={filteredVerifications.length}
        pendingRequestCount={pendingRequestCount}
        isRefreshing={isFetching && !isLoading}
        onRefresh={() => {
          void refetch();
        }}
      />

      {/* --------------------------------------------------------------------- */}
      {/* Aggregate overview */}
      {/* --------------------------------------------------------------------- */}

      <VerificationOverviewCards
        verifications={verifications}
        isLoading={isLoading && !data}
      />

      {/* --------------------------------------------------------------------- */}
      {/* Filters */}
      {/* --------------------------------------------------------------------- */}

      <VerificationFilterBar
        search={search}
        status={status}
        level={level}
        requestStatus={requestStatus}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onLevelChange={setLevel}
        onRequestStatusChange={setRequestStatus}
        onReset={resetFilters}
      />

      {/* --------------------------------------------------------------------- */}
      {/* Verification records */}
      {/* --------------------------------------------------------------------- */}

      <section
        aria-label="Verification records"
        className="space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[var(--foreground)]">
            Review requests
          </h2>

          <p
            className="text-sm text-[var(--foreground-muted)]"
            aria-live="polite"
          >
            {filteredVerifications.length.toLocaleString()}{" "}
            {filteredVerifications.length === 1
              ? "record"
              : "records"}
          </p>
        </div>

        <VerificationQueueTable
          verifications={filteredVerifications}
          isLoading={isLoading && !data}
          error={!data && error ? error.message : null}
          onRetry={() => {
            void refetch();
          }}
          onOpenVerification={openVerification}
        />
      </section>
    </main>
  );
}
