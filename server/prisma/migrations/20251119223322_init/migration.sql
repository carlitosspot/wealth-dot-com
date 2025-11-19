-- CreateTable
CREATE TABLE "Asset" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "assetId" TEXT NOT NULL,
    "nickname" TEXT,
    "balanceCurrent" REAL NOT NULL,
    "primaryAssetCategory" TEXT NOT NULL,
    "wealthAssetType" TEXT NOT NULL,
    "assetInfoJson" JSONB NOT NULL,
    "holdingsJson" JSONB,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "Asset_assetId_key" ON "Asset"("assetId");
