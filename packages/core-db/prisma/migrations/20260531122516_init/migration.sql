-- CreateTable
CREATE TABLE "ArtistSession" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "workingTitle" TEXT NOT NULL,
    "studio" TEXT,
    "createdByUserId" TEXT,
    "sessionCode" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "ArtistSessionParticipant" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sessionId" TEXT NOT NULL,
    "legalName" TEXT NOT NULL,
    "stageName" TEXT,
    "email" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "writerShare" REAL,
    "performerShare" REAL,
    "producerShare" REAL,
    "managerEmail" TEXT,
    "lawyerEmail" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ArtistSessionParticipant_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "ArtistSession" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ArtistHandshake" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "sessionId" TEXT NOT NULL,
    "participantId" TEXT NOT NULL,
    "biometricStatus" TEXT NOT NULL,
    "signedAt" DATETIME,
    "hashAnchor" TEXT NOT NULL,
    "payload" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "ArtistHandshake_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "ArtistSession" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ArtistHandshake_participantId_fkey" FOREIGN KEY ("participantId") REFERENCES "ArtistSessionParticipant" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Attorney" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "firm" TEXT NOT NULL,
    "barNumber" TEXT,
    "email" TEXT,
    "phone" TEXT,
    "address" TEXT,
    "website" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "AttorneyCase" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "caseRef" TEXT NOT NULL,
    "isrc" TEXT NOT NULL,
    "recordingTitle" TEXT NOT NULL,
    "primaryArtist" TEXT NOT NULL,
    "performerName" TEXT NOT NULL,
    "performerRole" TEXT NOT NULL,
    "share" REAL NOT NULL,
    "performerLegalName" TEXT,
    "performerStageName" TEXT,
    "ipiNumbers" TEXT,
    "ipiNote" TEXT,
    "claimBasis" TEXT,
    "rsrReviewDate" DATETIME,
    "rsrRegistryResult" TEXT,
    "rsrCommercialStatus" TEXT,
    "rsrCredited" TEXT,
    "attorneyId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'handshake_pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "AttorneyCase_attorneyId_fkey" FOREIGN KEY ("attorneyId") REFERENCES "Attorney" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AttorneyHandshake" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "caseId" TEXT NOT NULL,
    "legalName" TEXT NOT NULL,
    "stageName" TEXT,
    "email" TEXT NOT NULL,
    "biometricStatus" TEXT NOT NULL DEFAULT 'pending',
    "signedAt" DATETIME,
    "hashAnchor" TEXT,
    "payload" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "AttorneyHandshake_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "AttorneyCase" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Document" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "caseId" TEXT,
    "artistSessionId" TEXT,
    "type" TEXT NOT NULL,
    "storageUrl" TEXT NOT NULL,
    "hashAnchor" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Document_caseId_fkey" FOREIGN KEY ("caseId") REFERENCES "AttorneyCase" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Document_artistSessionId_fkey" FOREIGN KEY ("artistSessionId") REFERENCES "ArtistSession" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "ArtistSession_sessionCode_key" ON "ArtistSession"("sessionCode");

-- CreateIndex
CREATE UNIQUE INDEX "ArtistHandshake_participantId_key" ON "ArtistHandshake"("participantId");

-- CreateIndex
CREATE UNIQUE INDEX "AttorneyCase_caseRef_key" ON "AttorneyCase"("caseRef");
