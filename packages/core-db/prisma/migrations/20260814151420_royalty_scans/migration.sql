-- CreateTable
CREATE TABLE "RoyaltyScan" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "artist" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "isrc" TEXT,
    "status" TEXT NOT NULL DEFAULT 'complete',
    "sources" TEXT NOT NULL,
    "results" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
