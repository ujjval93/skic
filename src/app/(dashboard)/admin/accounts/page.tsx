import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { productionAccounts } from "@/lib/studentLogin";
import Accounts from "./Accounts";

export default async function AccountPage() {
  const { userId, sessionClaims } = await auth();
  if (!userId || (sessionClaims?.metadata as { role?: string })?.role !== "admin") notFound();
  const students = await prisma.student.findMany({
    where: { registerKey: { not: null } }, orderBy: { rollNumber: "asc" },
    select: { username: true, rollNumber: true, id: true, class: { select: { name: true } } },
  });
  return (
    <main className="mx-auto w-full max-w-3xl space-y-4 p-5">
      <Link className="text-blue-700" href="/list/students">← Students</Link>
      <h1 className="text-2xl font-bold">Student logins</h1>
      {!productionAccounts() && <p className="rounded bg-amber-50 p-4">Preview only. Configure production Clerk keys and enable SKIC_STUDENT_ACCOUNTS in the school environment to issue logins.</p>}
      <Accounts enabled={!!productionAccounts()} rows={students.map(s => ({
        username: s.username, roll: s.rollNumber ?? "—", group: s.class.name, linked: !s.id.startsWith("register_"),
      }))} />
    </main>
  );
}
