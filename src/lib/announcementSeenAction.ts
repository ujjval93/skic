"use server";

import prisma from "@/lib/prisma";
import { announcementWhere } from "@/lib/announcementFilter";
import { auth } from "@clerk/nextjs/server";

export async function markAnnouncementsSeen() {
  const { userId, sessionClaims } = await auth();
  if (!userId) return { changed: false };

  const role = (sessionClaims?.metadata as { role?: string })?.role;

  const latest = await prisma.announcement.findFirst({
    where: announcementWhere(role, userId),
    orderBy: { id: "desc" },
    select: { id: true },
  });
  if (!latest) return { changed: false };

  const seen = await prisma.announcementSeen.findUnique({ where: { userId } });
  if ((seen?.lastSeenId ?? 0) >= latest.id) return { changed: false };

  await prisma.announcementSeen.upsert({
    where: { userId },
    update: { lastSeenId: latest.id },
    create: { userId, lastSeenId: latest.id },
  });
  return { changed: true };
}