-- CreateEnum
CREATE TYPE "PlatformOwnershipChangeRequestStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'EXPIRED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "PlatformOwnershipAuditEventType" AS ENUM ('OWNER_INITIALIZED', 'OWNER_IDENTITY_UPDATED', 'OWNERSHIP_CHANGE_REQUESTED', 'OWNERSHIP_CHANGE_APPROVED', 'OWNERSHIP_CHANGE_REJECTED', 'OWNERSHIP_CHANGE_CANCELLED', 'OWNERSHIP_TRANSFER_COMPLETED', 'OWNERSHIP_RECOVERY_INITIATED', 'OWNERSHIP_RECOVERY_COMPLETED', 'OWNERSHIP_PROTECTION_VIOLATION');

-- CreateTable
CREATE TABLE "platform_owners" (
    "id" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "singletonKey" TEXT NOT NULL DEFAULT 'SISIMOVE_PRIMARY_OWNER',
    "ownerIdentityPublicId" TEXT NOT NULL,
    "appointedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "appointedByIdentityPublicId" TEXT,
    "version" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "platform_owners_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "platform_ownership_change_requests" (
    "id" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "currentOwnerIdentityPublicId" TEXT NOT NULL,
    "proposedOwnerIdentityPublicId" TEXT NOT NULL,
    "requestedByIdentityPublicId" TEXT NOT NULL,
    "reason" TEXT NOT NULL,
    "status" "PlatformOwnershipChangeRequestStatus" NOT NULL DEFAULT 'PENDING',
    "reviewedByIdentityPublicId" TEXT,
    "reviewedAt" TIMESTAMP(3),
    "rejectionReason" TEXT,
    "expiresAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "platform_ownership_change_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "platform_ownership_audit_events" (
    "id" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "type" "PlatformOwnershipAuditEventType" NOT NULL,
    "actorIdentityPublicId" TEXT,
    "previousOwnerIdentityPublicId" TEXT,
    "newOwnerIdentityPublicId" TEXT,
    "changeRequestPublicId" TEXT,
    "reason" TEXT,
    "metadata" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "platform_ownership_audit_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "platform_owners_publicId_key" ON "platform_owners"("publicId");

-- CreateIndex
CREATE UNIQUE INDEX "platform_owners_singletonKey_key" ON "platform_owners"("singletonKey");

-- CreateIndex
CREATE UNIQUE INDEX "platform_owners_ownerIdentityPublicId_key" ON "platform_owners"("ownerIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_owners_ownerIdentityPublicId_idx" ON "platform_owners"("ownerIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_owners_appointedAt_idx" ON "platform_owners"("appointedAt");

-- CreateIndex
CREATE UNIQUE INDEX "platform_ownership_change_requests_publicId_key" ON "platform_ownership_change_requests"("publicId");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_currentOwnerIdentityPubl_idx" ON "platform_ownership_change_requests"("currentOwnerIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_proposedOwnerIdentityPub_idx" ON "platform_ownership_change_requests"("proposedOwnerIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_requestedByIdentityPubli_idx" ON "platform_ownership_change_requests"("requestedByIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_reviewedByIdentityPublic_idx" ON "platform_ownership_change_requests"("reviewedByIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_status_idx" ON "platform_ownership_change_requests"("status");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_expiresAt_idx" ON "platform_ownership_change_requests"("expiresAt");

-- CreateIndex
CREATE INDEX "platform_ownership_change_requests_createdAt_idx" ON "platform_ownership_change_requests"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "platform_ownership_audit_events_publicId_key" ON "platform_ownership_audit_events"("publicId");

-- CreateIndex
CREATE INDEX "platform_ownership_audit_events_type_idx" ON "platform_ownership_audit_events"("type");

-- CreateIndex
CREATE INDEX "platform_ownership_audit_events_actorIdentityPublicId_idx" ON "platform_ownership_audit_events"("actorIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_audit_events_previousOwnerIdentityPublic_idx" ON "platform_ownership_audit_events"("previousOwnerIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_audit_events_newOwnerIdentityPublicId_idx" ON "platform_ownership_audit_events"("newOwnerIdentityPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_audit_events_changeRequestPublicId_idx" ON "platform_ownership_audit_events"("changeRequestPublicId");

-- CreateIndex
CREATE INDEX "platform_ownership_audit_events_createdAt_idx" ON "platform_ownership_audit_events"("createdAt");
