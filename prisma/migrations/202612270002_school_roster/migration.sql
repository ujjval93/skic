BEGIN;
LOCK TABLE "Student" IN SHARE ROW EXCLUSIVE MODE;

-- Keep the sequence high-water mark, including deleted and previously issued IDs.
SELECT setval('student_login_seq', GREATEST(
  (SELECT last_value + is_called::int FROM student_login_seq),
  (SELECT COALESCE(MAX(substring(lower(username) FROM 5)::bigint), 0) + 1
   FROM "Student" WHERE lower(username) ~ '^skic[0-9]{4,9}$')
), false);

-- Only unissued register records. Clerk-linked identities must keep their login.
-- Student foreign keys on results and attendance cascade on ID update.
DO $$
DECLARE
  pupil record;
  n text;
  login text;
BEGIN
  FOR pupil IN
    SELECT s.id FROM "Student" s
    JOIN "Grade" g ON g.id = s."gradeId"
    JOIN "Class" c ON c.id = s."classId"
    WHERE s."registerKey" IS NOT NULL AND s.id = 'register_' || s.username
      AND (s.username ~ '^[0-9]+$' OR s.username ~ '^skic0[0-9]{5}$')
    ORDER BY g.level, c.name, CASE WHEN s."rollNumber" ~ '^[0-9]+$'
      THEN s."rollNumber"::numeric END, s.id
  LOOP
    n := nextval('student_login_seq')::text;
    login := 'skic' || lpad(n, greatest(4, length(n)), '0');
    UPDATE "Student" SET username = login, id = 'register_' || login WHERE id = pupil.id;
  END LOOP;
END $$;

-- Use separate pre-primary grades. Numbered classes share grades across media.
INSERT INTO "Grade" (level) SELECT generate_series(-1,10) ON CONFLICT (level) DO NOTHING;
INSERT INTO "Class" (name, capacity, "gradeId")
SELECT CASE level WHEN -1 THEN 'LKG' WHEN 0 THEN 'UKG' ELSE level::text || 'E' END, 100, id
FROM "Grade" WHERE level BETWEEN -1 AND 10
ON CONFLICT (name) DO NOTHING;
COMMIT;
