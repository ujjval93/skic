"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { productionAccounts, provision, temporaryPassword, validBatch } from "@/lib/studentLogin";

export async function issueLogins(usernames: string[], mode: "create" | "reset") {
  const { userId, sessionClaims } = await auth();
  if (!userId || (sessionClaims?.metadata as { role?: string })?.role !== "admin" ||
      !productionAccounts() || !validBatch(usernames, mode)) throw new Error("Unavailable");

  const { users } = await clerkClient();
  const admin = await users.getUser(userId);
  if (admin.publicMetadata.role !== "admin") throw new Error("Unavailable");

  const results: { username: string; password?: string; error?: string }[] = [];
  for (const username of usernames) {
    try {
      const student = await prisma.student.findUniqueOrThrow({
        where: { username }, select: { id: true, registerKey: true },
      });
      if (!student.registerKey) throw new Error();
      const sourceId = "register_" + username;
      if (mode === "reset") {
        const account = await users.getUser(student.id);
        if (account.publicMetadata.role !== "student" || account.externalId !== sourceId ||
            account.username !== username) throw new Error();
        const password = temporaryPassword();
        await users.updateUser(student.id, { password, signOutOfOtherSessions: true });
        await users.setPasswordCompromised(student.id, { revokeAllSessions: true });
        results.push({ username, password });
      } else {
        if (student.id !== sourceId) throw new Error();
        results.push(await provision(username, {
          create: async password => (await users.createUser({
            username, password, externalId: sourceId, publicMetadata: { role: "student" },
          })).id,
          requireChange: id => users.setPasswordCompromised(id),
          link: async id => {
            // Existing Result and Attendance foreign keys cascade on ID update.
            await prisma.student.update({
              where: { id: sourceId, username }, data: { id },
            });
          },
          remove: id => users.deleteUser(id),
        }));
      }
    } catch {
      results.push({ username, error: "Check the Clerk account and register before retrying." });
      break;
    }
  }
  revalidatePath("/admin/accounts");
  return results;
}
