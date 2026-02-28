/*
  Warnings:

  - You are about to drop the column `header` on the `Template` table. All the data in the column will be lost.
  - Added the required column `variables` to the `Template` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Template" DROP COLUMN "header",
ADD COLUMN     "Image" TEXT,
ADD COLUMN     "headerType" TEXT,
ADD COLUMN     "variables" JSONB NOT NULL;
