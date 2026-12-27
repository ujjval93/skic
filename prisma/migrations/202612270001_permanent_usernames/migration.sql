BEGIN;
-- Reserve a lifetime number only on admission. Never recycle deleted accounts.
CREATE SEQUENCE "student_login_seq" MAXVALUE 999999999;
SELECT setval('"student_login_seq"', COALESCE(MAX(substring(lower("username") FROM 5)::bigint), 0) + 1, false)
FROM "Student" WHERE lower("username") ~ '^skic[0-9]{6,9}$';

-- Remember the original workbook slot even after a class change.
ALTER TABLE "Student" ADD COLUMN "registerKey" TEXT;
UPDATE "Student" s SET "registerKey" = COALESCE(s."academicYear", '') || ':' || c.name || ':' || s."rollNumber"
FROM "Class" c WHERE c.id = s."classId" AND s."rollNumber" IS NOT NULL;
CREATE UNIQUE INDEX "Student_registerKey_key" ON "Student"("registerKey");
CREATE UNIQUE INDEX "Student_classId_academicYear_rollNumber_key"
 ON "Student"("classId", "academicYear", "rollNumber");
CREATE UNIQUE INDEX "Student_unspecified_session_roll"
 ON "Student"("classId", "rollNumber") WHERE "academicYear" IS NULL;
DROP INDEX "Student_rollNumber_key";
COMMIT;
