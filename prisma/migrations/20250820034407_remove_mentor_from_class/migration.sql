/*
  Warnings:

  - You are about to drop the column `mentorId` on the `Class` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Class" DROP CONSTRAINT "Class_mentorId_fkey";

-- AlterTable
ALTER TABLE "public"."Class" DROP COLUMN "mentorId";
