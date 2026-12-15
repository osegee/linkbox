-- AlterTable
ALTER TABLE "RefreshToken" ALTER COLUMN "revokedAt" DROP NOT NULL,
ALTER COLUMN "revokedAt" DROP DEFAULT;
