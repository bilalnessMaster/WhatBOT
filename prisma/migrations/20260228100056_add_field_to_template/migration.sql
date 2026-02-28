/*
  Warnings:

  - You are about to drop the column `Text` on the `Template` table. All the data in the column will be lost.
  - Added the required column `body` to the `Template` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Template" DROP COLUMN "Text",
ADD COLUMN     "body" TEXT NOT NULL;
