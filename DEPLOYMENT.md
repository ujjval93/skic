# SKIC launch checklist

Use the repository root as a Next.js project on Vercel. Keep preview data separate from live school records. The homepage reads PostgreSQL at request time.

## Project environment

Set these values in the hosting environment. Keep secrets out of Git, support tickets and chat.

| Variable | Source |
| --- | --- |
| DATABASE_URL | PostgreSQL connection string |
| NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY | Clerk application |
| CLERK_SECRET_KEY | Same Clerk application, server only |
| NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME | Cloudinary account used for profile images |

Enable username and password sign-in in Clerk. Set the role in each user's public metadata to admin, teacher, student or parent. Include public metadata in the session token as `{"metadata":"{{user.public_metadata}}"}`. Verify role claims after a fresh login. Staff and family IDs in PostgreSQL must match their Clerk user IDs.

The upload widgets use the Cloudinary preset `school`. Restrict the preset to appropriate image types and sizes. Confirm the school permits the intended photo access before uploading any student photos.

## Release checks

1. Use Node 24 and run `npm ci`, `npm test`, `npm run lint`, `npx prisma validate` and `npm run build`.
2. Back up the target database. Check `npx prisma migrate status` with the intended database connection. Review existing tables and migration history before applying pending migrations with `npx prisma migrate deploy`. Keep demo seeds out of production.
3. Test a preview with test accounts. Check signed-out redirects, each role's dashboard, attendance for an assigned class, parent visibility, exam editing and image uploads.
4. Check school contact details, directions, academic claims and photographs. School-wide announcements appear publicly on their date. Keep personal information out of them.
5. Verify the production domain in the hosting and authentication settings before promoting the tested release. Check sign-in and sign-out again on the final domain.

## Current limits

Admissions uses phone and email. Parents, lessons, assignments, results and events have listing pages without editing controls. Clerk and PostgreSQL are separate services. If a user change fails, verify both records before retrying.

## Class-wise Excel import

Keep the original .xlsx outside the repository. Use the first worksheet, under 800 KB. Each group starts with a heading such as `Class 10A (2026-2027) - Girls` followed by these seven columns in order.

| SR | Roll No. | D.O.B | Name | Mother Name | Father Name | Address |
| --- | --- | --- | --- | --- | --- | --- |

Use day/month/year dates and store rolls as text if they have leading zeroes. Verify the register describes the desired cohort before saving. Sessions are recorded only where printed on each heading. The same class label shares one class across years. Mixed groups keep gender blank. Missing or invalid dates stay empty. The full name stays in the name field.

After checking the database and applying migrations, sign in as admin and open Students → Import Excel. Preview the file and check flagged row numbers. Confirm to save. The equivalent PowerShell workflow from the project root uses the local .env file.

```powershell
npm ci
npx prisma generate
$file = "$HOME\Downloads\SKIC_All_Students_One_Sheet.xlsx"
npm run register -- "$file" --check
npx prisma migrate status
# After reviewing pending migrations and backing up the intended database
npx prisma migrate deploy
npm run register -- "$file"
# Only after reviewing the preview
npm run register -- "$file" --save
```

The check reads only the workbook. Preview checks the database without writing. Save creates missing grades and classes, with new class capacity set to the number imported. Review capacities before future enrolments. Existing roll or username matches are skipped. Reconcile older records without matching rolls or usernames manually first. Duplicate rolls within the file are excluded. Errors roll back the batch.

Imported records use register IDs and the roll as username. Parent names are descriptive only. This does not create or link Clerk accounts. Keep student and parent access separate until identities have been verified.
