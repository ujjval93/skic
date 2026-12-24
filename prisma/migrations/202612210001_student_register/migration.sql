ALTER TABLE "Student"
  ADD COLUMN "rollNumber" TEXT,
  ADD COLUMN "motherName" TEXT,
  ADD COLUMN "fatherName" TEXT,
  ADD COLUMN "academicYear" TEXT,
  ALTER COLUMN "parentId" DROP NOT NULL,
  ALTER COLUMN "birthday" DROP NOT NULL,
  ALTER COLUMN "sex" DROP NOT NULL,
  ALTER COLUMN "bloodType" DROP NOT NULL;
CREATE UNIQUE INDEX "Student_rollNumber_key" ON "Student"("rollNumber");
