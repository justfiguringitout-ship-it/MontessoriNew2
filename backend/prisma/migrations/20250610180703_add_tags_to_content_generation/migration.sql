-- AlterTable
ALTER TABLE "content_generations" ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];
