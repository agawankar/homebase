-- Add status column, backfill from the old completed boolean, then drop it
ALTER TABLE "Todo" ADD COLUMN "status" TEXT NOT NULL DEFAULT 'TODO';

UPDATE "Todo" SET "status" = 'DONE' WHERE "completed" = true;

ALTER TABLE "Todo" DROP COLUMN "completed";
