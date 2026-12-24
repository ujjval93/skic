"use server";

import { auth } from "@clerk/nextjs/server";
import prisma from "./prisma";
import { announcementWhere } from "./announcementFilter";

export async function markAnnouncementsSeen() {
  const { userId, sessionClaims } = await auth();
  const role = (sessionClaims?.metadata as { role?: string })?.role;
  if (!userId || role === "admin") return { changed: false };
  const newest = await prisma.announcement.findFirst({
    where: announcementWhere(role, userId),
    orderBy: { id: "desc" }, select: { id: true },
  });
  if (!newest) return { changed: false };
  await prisma.announcementSeen.createMany({ data: [{ userId }], skipDuplicates: true });
  const result = await prisma.announcementSeen.updateMany({
    where: { userId, lastSeenId: { lt: newest.id } },
    data: { lastSeenId: newest.id },
  });
  return { changed: result.count > 0 };
}
