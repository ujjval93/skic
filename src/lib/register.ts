import { registerKey } from "./studentIdentity";
import readExcel from "read-excel-file/node";

type Group = { level: number; label: string; year: string | null; sex: "MALE" | "FEMALE" | null };
export type Entry = Group & {
  row: number; roll: string; name: string; mother: string; father: string;
  birthday: Date | null; address: string;
};

function parseDate(value: unknown) {
  if (value instanceof Date) return value <= new Date() ? value : null;
  const parts = String(value).trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
  if (!parts) return null;
  const [, d, m, y] = parts.map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return y >= 1900 && date <= new Date() && date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d && date.getUTCFullYear() === y ? date : null;
}

export async function readRegister(buffer: Buffer) {
  if (buffer.length > 800000) throw new Error("File too large");
  const rows = await readExcel(buffer);
  const candidates: Entry[] = [];
  const counts = new Map<string, number[]>();
  const issues: Record<string, number[]> = {};
  function note(reason: string, row: number) {
    (issues[reason] ??= []).push(row);
  }
  let group: Group | undefined;
  let header = false;
  for (const [index, cells] of rows.entries()) {
    const row = index + 1;
    const [first, roll, dob, name, mother, father, address] =
      Array.from({ length: 7 }, (_, i) => String(cells[i] ?? "").trim());
    if (/^Class\s/i.test(first)) {
      const match = first.match(/^Class\s+(1[0-2]|[1-9])([A-Z]?)\b/i);
      if (!match) throw new Error("Invalid class heading");
      const girls = /\bgirls\b/i.test(first), boys = /\bboys\b/i.test(first);
      group = { level: Number(match[1]), label: match[1] + match[2].toUpperCase(),
        year: first.match(/\d{4}-\d{4}/)?.[0] ?? null,
        sex: girls === boys ? null : girls ? "FEMALE" : "MALE" };
      header = false;
      continue;
    }
    if (first === "SR") {
      if ([roll, dob, name, mother, father, address].join("|") !== "Roll No.|D.O.B|Name|Mother Name|Father Name|Address")
        throw new Error("Wrong columns");
      header = true;
      continue;
    }
    if (!roll && !/^\d+$/.test(first) && !name) continue;
    if (!group || !header) throw new Error("Missing header");
    if (!/^\d{1,12}$/.test(roll)) { note("Invalid roll number", row); continue; }
    const key = registerKey(group.label, group.year, roll);
    if (!counts.has(key)) counts.set(key, []);
    counts.get(key)!.push(row);
    if (!name) { note([dob, mother, father, address].some(Boolean) ? "Missing name" : "Blank", row); continue; }
    const birthday = parseDate(cells[2]);
    if (!birthday) note(dob ? "Check date" : "Missing date", row);
    if (!group.sex) note("Unknown gender", row);
    if (!group.year) note("Session not specified", row);
    if (!mother || !father || !address) note("Incomplete family or address", row);
    candidates.push({ ...group, row, roll, name, mother, father, address, birthday });
  }
  for (const rows of counts.values()) {
    if (rows.length > 1) rows.forEach(row => note("Duplicate roll", row));
  }
  const entries = candidates.filter(s => counts.get(registerKey(s.label, s.year, s.roll))?.length === 1);
  if (!counts.size) throw new Error("No register rows");
  return { entries, issues, total: [...counts.values()].reduce((a, b) => a + b.length, 0) };
}
