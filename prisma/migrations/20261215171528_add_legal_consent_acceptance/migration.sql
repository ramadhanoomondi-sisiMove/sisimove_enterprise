-- CreateTable
CREATE TABLE "legal_consent_acceptances" (
    "id" TEXT NOT NULL,
    "publicId" TEXT NOT NULL,
    "identityId" TEXT NOT NULL,
    "termsVersion" TEXT NOT NULL,
    "privacyPolicyVersion" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "legal_consent_acceptances_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "legal_consent_acceptances_publicId_key" ON "legal_consent_acceptances"("publicId");

-- CreateIndex
CREATE INDEX "legal_consent_acceptances_identityId_idx" ON "legal_consent_acceptances"("identityId");

-- CreateIndex
CREATE INDEX "legal_consent_acceptances_acceptedAt_idx" ON "legal_consent_acceptances"("acceptedAt");

-- AddForeignKey
ALTER TABLE "legal_consent_acceptances" ADD CONSTRAINT "legal_consent_acceptances_identityId_fkey" FOREIGN KEY ("identityId") REFERENCES "identities"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
