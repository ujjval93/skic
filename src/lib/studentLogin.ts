import { randomBytes } from "node:crypto";

export function temporaryPassword() {
  return randomBytes(18).toString("base64url") + "aA4!";
}

export function productionAccounts() {
  return process.env.CLERK_SECRET_KEY?.startsWith("sk_live_") &&
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") &&
    process.env.SKIC_STUDENT_ACCOUNTS === "enabled";
}

export function validBatch(rolls: string[], mode: string) {
  return Array.isArray(rolls) && rolls.length > 0 && rolls.length <= 10 &&
    (mode === "create" || (mode === "reset" && rolls.length === 1)) &&
    rolls.every(r => typeof r === "string" && /^\d{4,12}$/.test(r)) &&
    new Set(rolls).size === rolls.length;
}

export async function provision(
  roll: string,
  operations: {
    create: (password: string) => Promise<string>;
    requireChange: (id: string) => Promise<unknown>;
    link: (id: string) => Promise<void>;
    remove: (id: string) => Promise<unknown>;
  }
) {
  const password = temporaryPassword();
  const id = await operations.create(password);
  try {
    await operations.requireChange(id);
    await operations.link(id);
    return { roll, password };
  } catch (error) {
    await operations.remove(id);
    throw error;
  }
}
