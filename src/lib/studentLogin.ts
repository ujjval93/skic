import { randomBytes } from "node:crypto";

export function temporaryPassword() {
  return randomBytes(18).toString("base64url") + "aA4!";
}

export function productionAccounts() {
  return process.env.CLERK_SECRET_KEY?.startsWith("sk_live_") &&
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY?.startsWith("pk_live_") &&
    process.env.SKIC_STUDENT_ACCOUNTS === "enabled";
}

export function validBatch(usernames: string[], mode: string) {
  return Array.isArray(usernames) && usernames.length > 0 && usernames.length <= 10 &&
    (mode === "create" || (mode === "reset" && usernames.length === 1)) &&
    usernames.every(r => typeof r === "string" && /^(?:\d{1,12}|skic\d{4,9})$/.test(r)) &&
    new Set(usernames).size === usernames.length;
}

export async function provision(
  username: string,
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
    return { username, password };
  } catch (error) {
    await operations.remove(id);
    throw error;
  }
}
