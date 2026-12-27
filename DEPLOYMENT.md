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

Keep the original .xlsx outside the repository. Upload under 800 KB. Only All Classes, All Students or the first worksheet (in that priority) is read. Headers may be reordered. Use Name or Student Name, plus Class or a class heading and Roll No. The importer also accepts Roll No. (Selected Topic), DOB, parent names, Address, Gender and Academic Session. Other columns are ignored. A class value like 1E takes precedence over a plain Class 1 group heading. Example legacy layout:

| SR | Roll No. | D.O.B | Name | Mother Name | Father Name | Address |
| --- | --- | --- | --- | --- | --- | --- |

Use day/month/year dates and store rolls as text if they have leading zeroes. Verify the register describes the desired cohort before saving. Sessions come from the row or heading. Two-digit birth years are interpreted as 20YY and flagged. Blank rolls are skipped unless enabled in the web preview. When enabled, a matching class, session, student and family names and DOB prevent repeat import. Edit existing records for corrections. The same class label shares one class across years. Mixed groups keep gender blank. Missing or invalid dates stay empty. The full name stays in the name field.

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

The check reads only the workbook. Preview checks the database without writing. Save creates missing grades and classes, with new class capacity set to the number imported. Review capacities before future enrolments. Use this import for new admissions only. Original import slots and current placements are checked by session, class and roll. Duplicate rolls within one class and session are excluded. Unknown sessions share one slot per class and roll. Errors roll back the batch.

Back up PostgreSQL and apply migrations before starting the updated app. Pause imports and account creation while migrating. Pending numeric register logins and old zero-prefixed six-digit placeholders receive IDs in grade, class and numeric roll order. Already linked Clerk accounts retain their usernames. New admissions in both media share one sequence starting at `skic0001` on a fresh installation. The sequence can have gaps.

Use Class LKG, Class UKG, Class 1E through Class 10E for English workbooks. Include the session on each heading. Plain numeric classes remain Hindi medium. LKG and UKG use grade levels -1 and 0 internally. The migration adds missing English classes with capacity 100 each. Adjust these in Classes before importing.

For promotion, open Students → student details → Edit. Update class, session (YYYY-YYYY) and current roll. The grade follows the class. Keep the original record and login. Never reimport returning students as new admissions or delete and recreate their profiles. A different session or class can create a duplicate student. This edit replaces the current placement and does not archive a class history.

Imported records use temporary register IDs until linked. Parent names are descriptive only. This does not create or link Clerk accounts. Keep student and parent access separate until identities have been verified.

## Issue student logins

The register import creates school records only. Open Students → Student logins as an admin to review them. Pending means a register ID. Linked means a Clerk-style ID is stored, not proof of successful sign-in.

1. Replace any disclosed secrets. In the production Clerk instance, allow numeric usernames, require a password, make email and phone optional, and check the reset-password session task. Use restricted sign-up for the school. The backend issues accounts with the permanent username and no contact information. Check any other required fields before starting.
2. Confirm the intended database, production sign-in domain, admin role and session metadata. Back up the register. Use the same Clerk instance for the lifetime of these links. Live keys plus SKIC_STUDENT_ACCOUNTS=enabled enable issuance. Leave this setting unset in previews and development.
3. Select two authorised students first. Confirm the student, class, roll and permanent username, issue accounts, and hand each student only their own credentials privately. Clear passwords before leaving the screen. Temporary passwords are displayed once and remain valid until changed or reset. Verify both students are prompted to change passwords and can see only their own records before continuing.
4. Continue in groups of up to ten. A failure stops the batch. Check Clerk and the linked record before retrying. Earlier successful accounts remain linked. If a response was lost, reset only the affected linked student after verifying identity. Do not delete existing accounts to resolve a username collision.
5. The reset button revokes sessions and replaces the password. If the reset fails partway through, inspect Clerk and retry before handing out credentials. Account creation and database linking are separate operations. If automatic cleanup fails, reconcile the Clerk external ID against the register ID before retrying.

### Public homepage profiles

Set these optional server environment variables to JSON arrays and restart or redeploy.
Use only details and photos approved for public display. Keep private register data out of these lists.
The principal is already shown. Without photos the page shows initials.

- `SKIC_PUBLIC_TEACHERS` entries take a string `name`, string `subject` and optional `photo`.
- `SKIC_PUBLIC_TOPPERS` entries take a string `name`, numeric `grade` (10 or 12), numeric `year`, positive integer `rank`, numeric `percentage` (0–100) and optional `photo`.

For photos use a public file like `/profiles/faculty-01.webp` under `public/profiles`.
An invalid list is hidden and its variable name is logged.

### Get in Touch

The homepage submits enquiries directly to Web3Forms using the public form ID in EnquiryForm.tsx.
Override it with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY before building to change the recipient form.
Verify delivery with a non-sensitive test enquiry and check the registered inbox and spam folder.

### Traffic and database capacity

- Apply the dashboard index migration during a low-traffic window. Standard PostgreSQL index builds may briefly block writes. Check the database target and backup first.
- The app shares a pool per Node process. SKIC_DB_POOL_SIZE defaults to 5. Budget for all live processes, deployments and background tasks when choosing the limit. Use the provider's pooled PostgreSQL URL for the app and a direct URL for migration commands.
- Only public student and faculty totals are reused for up to 60 seconds per worker. Announcements are fetched fresh. Form lookup reuse is limited to one server render.
- For local checks use synthetic records and a production build. Run npm run build, then npm start. In a second terminal run node scripts/check-home.mjs 2000 25. This measures warm HTML requests on loopback with 25 workers. It excludes static assets, browser rendering, sign-in and portal activity.
- Before a busy results day, test staging with separate test accounts and synthetic data. Increase active sessions in steps, checking response times, HTTP failures, pool waits and database CPU against the expected mix of dashboard, attendance and result views.
