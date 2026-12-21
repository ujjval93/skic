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
