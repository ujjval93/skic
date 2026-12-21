"use server";

import { auth, clerkClient } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { productionAccounts, provision, temporaryPassword, validBatch } from "@/lib/studentLogin";

export async function issueLogins(rolls: string[], mode: "create" | "reset") {
  const { userId, sessionClaims } = await auth();
  if (!userId || (sessionClaims?.metadata as { role?: string })?.role !== "admin" ||
      !productionAccounts() || !validBatch(rolls, mode)) throw new Error("Unavailable");

  const { users } = await clerkClient();
  const admin = await users.getUser(userId);
  if (admin.publicMetadata.role !== "admin") throw new Error("Unavailable");

  const results: { roll: string; password?: string; error?: string }[] = [];
  for (const roll of rolls) {
    try {
      const student = await prisma.student.findUniqueOrThrow({
        where: { rollNumber: roll }, select: { id: true, username: true },
      });
      const sourceId = "register_" + roll;
      if (student.username !== roll) throw new Error();
      if (mode === "reset") {
        const account = await users.getUser(student.id);
        if (account.publicMetadata.role !== "student" || account.externalId !== sourceId ||
            account.username !== roll) throw new Error();
        const password = temporaryPassword();
        await users.updateUser(student.id, { password, signOutOfOtherSessions: true });
        await users.setPasswordCompromised(student.id, { revokeAllSessions: true });
        results.push({ roll, password });
      } else {
        if (student.id !== sourceId) throw new Error();
        results.push(await provision(roll, {
          create: async password => (await users.createUser({
            username: roll, password, externalId: sourceId, publicMetadata: { role: "student" },
          })).id,
          requireChange: id => users.setPasswordCompromised(id),
          link: async id => {
            // Existing Result and Attendance foreign keys cascade on ID update.
            await prisma.student.update({
              where: { id: sourceId, rollNumber: roll, username: roll }, data: { id },
            });
          },
          remove: id => users.deleteUser(id),
        }));
      }
    } catch {
      results.push({ roll, error: "Check the Clerk account and register before retrying." });
      break;
    }
  }
  revalidatePath("/admin/accounts");
  return results;
}
