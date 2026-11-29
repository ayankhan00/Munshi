-- AlterTable
ALTER TABLE "User" ADD COLUMN     "hiddenPages" TEXT[] DEFAULT ARRAY[]::TEXT[];
