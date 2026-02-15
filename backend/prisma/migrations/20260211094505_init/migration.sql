-- CreateTable
CREATE TABLE "AnalysisHistory" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fileName" TEXT NOT NULL,
    "uploadDate" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "LogEntry" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "analysisId" INTEGER NOT NULL,
    "level" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "timestamp" DATETIME NOT NULL,
    "suggestion" TEXT,
    CONSTRAINT "LogEntry_analysisId_fkey" FOREIGN KEY ("analysisId") REFERENCES "AnalysisHistory" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
