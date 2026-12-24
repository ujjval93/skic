import "dotenv/config";
import { readFile } from "node:fs/promises";
import { importRegister } from "../src/lib/importRegister";
import { readRegister } from "../src/lib/register";
import prisma from "../src/lib/prisma";

async function main() {
  const [, , path, mode] = process.argv;
  if (!path || !/\.xlsx$/i.test(path)) throw new Error();
  const bytes = await readFile(path);
  if (mode === "--check") {
    const { entries, total, issues } = await readRegister(bytes);
    console.log({ total, eligible: entries.length, issues });
    return;
  }
  if (!process.env.DATABASE_URL || (mode && mode !== "--save")) throw new Error();
  const report = await importRegister(bytes, mode === "--save");
  console.log(report);
  if (report.blocked.length) process.exitCode = 1;
}
main().catch(() => {
  console.error("Check the workbook path, class headings, database connection and migration status.");
  process.exitCode = 1;
}).finally(() => prisma.$disconnect());
