-- CreateTable
CREATE TABLE "Template" (
    "id" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "Text" TEXT NOT NULL,
    "header" TEXT NOT NULL,
    "hasButton" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Template_pkey" PRIMARY KEY ("id")
);
