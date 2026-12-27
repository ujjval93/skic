import type { Prisma } from "@prisma/client";

export function registerKey(label: string, year: string | null, roll: string) {
  return [year, label, roll].join(":");
}

// PostgreSQL allocates distinct numbers across concurrent admissions and batches.
// Sequence gaps on rollback are intentional. Preview must never call this.
export async function allocateUsernames(db: Pick<Prisma.TransactionClient, "$queryRaw">, count: number) {
  const ids = await db.$queryRaw<{ n: bigint }[]>`
    SELECT nextval('student_login_seq') AS n FROM generate_series(1, ${count}::int)
  `;
  return ids.map(({ n }) => "skic" + String(n).padStart(4, "0"));
}
