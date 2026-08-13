-- CreateTable
CREATE TABLE "Work" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "isrc" TEXT,
    "iswc" TEXT,
    "genres" TEXT,
    "territories" TEXT,
    "releaseDate" DATETIME,
    "durationSec" INTEGER,
    "recordingLabel" TEXT,
    "publisher" TEXT,
    "status" TEXT NOT NULL DEFAULT 'active',
    "advanceAmount" REAL NOT NULL DEFAULT 0,
    "recoupedAmount" REAL NOT NULL DEFAULT 0,
    "artistSessionId" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "WorkContributor" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "workId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "share" REAL,
    "email" TEXT,
    "ipiNumber" TEXT,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "WorkContributor_workId_fkey" FOREIGN KEY ("workId") REFERENCES "Work" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Contract" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "workId" TEXT,
    "title" TEXT NOT NULL,
    "storageUrl" TEXT NOT NULL,
    "docHash" TEXT NOT NULL,
    "territory" TEXT,
    "effectiveDate" DATETIME,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Contract_workId_fkey" FOREIGN KEY ("workId") REFERENCES "Work" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Work_isrc_key" ON "Work"("isrc");
