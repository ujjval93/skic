ALTER TABLE "Teacher"
  ADD COLUMN "showOnHomepage" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN "qualification" TEXT,
  ADD COLUMN "designation" TEXT;
