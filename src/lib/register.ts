import { registerClass } from "./schoolClass";
import { registerKey } from "./studentIdentity";
import { createHash } from "node:crypto";
import readExcel, { readSheetNames } from "read-excel-file/node";

type Group = { level: number; label: string; year: string | null; sex: "MALE" | "FEMALE" | null };
export type Entry = Group & {
  row: number; roll: string; name: string; mother: string; father: string;
  birthday: Date | null; address: string;
};

function parseDate(value: unknown) {
  if (value instanceof Date) return value <= new Date() ? value : null;
  const parts = String(value).trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{2}|\d{4})$/);
  if (!parts) return null;
  const [, d, m, year] = parts.map(Number);
  const y = parts[3].length === 2 ? 2000 + year : year;
  const date = new Date(Date.UTC(y, m - 1, d));
  return y >= 1900 && date <= new Date() && date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d && date.getUTCFullYear() === y ? date : null;
}

const aliases = {
  name: ["name", "studentname", "studentsname"],
  roll: ["rollno", "rollnumber", "rollnoselectedtopic", "rollnumberselectedtopic"],
  mother: ["mothername", "mothersname"],
  father: ["fathername", "fathersname"],
  address: ["address", "homeaddress"],
  birthday: ["dob", "dateofbirth", "birthdate"],
  placement: ["class", "classname"],
  year: ["session", "academicsession", "academicyear"],
  sex: ["sex", "gender"],
};
type Field = keyof typeof aliases;
type Columns = Partial<Record<Field, number>>;
const normalize = (v: unknown) => String(v ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

function header(cells: unknown[]) {
  const names = cells.map(normalize);
  if (!names.some(n => aliases.name.includes(n)) ||
      !names.some(n => aliases.roll.includes(n) || aliases.placement.includes(n))) return;
  const columns: Columns = {};
  for (const field of Object.keys(aliases) as Field[]) {
    names.forEach((n, i) => {
      if (!aliases[field].includes(n)) return;
      if (columns[field] !== undefined) throw new Error("Ambiguous register header");
      columns[field] = i;
    });
  }
  return columns;
}

export function fallbackKey(s: Pick<Entry, "label" | "year" | "name" | "mother" | "father" | "birthday">) {
  const identity = [s.name, s.mother, s.father, s.birthday?.toISOString() ?? ""]
    .map(v => v.trim().toLowerCase().replace(/\s+/g, " "));
  const hash = createHash("sha256").update(JSON.stringify(identity)).digest("hex");
  return registerKey(s.label, s.year, "pending-" + hash);
}

export async function readRegister(buffer: Buffer, includeMissing = false) {
  if (buffer.length > 800000) throw new Error("File too large");
  const names = await readSheetNames(buffer);
  const sheet = names.find(n => normalize(n) === "allclasses") ??
    names.find(n => normalize(n) === "allstudents") ?? names[0];
  return { ...parseRows(await readExcel(buffer, { sheet }), includeMissing), sheet };
}

export function parseRows(rows: unknown[][], includeMissing = false) {
  const candidates: Entry[] = [];
  const counts = new Map<string, number[]>();
  const issues: Record<string, number[]> = {};
  function note(reason: string, row: number) {
    (issues[reason] ??= []).push(row);
  }
  let group: Group | undefined;
  let columns: Columns | undefined;
  let total = 0;
  for (const [index, cells] of rows.entries()) {
    const row = index + 1;
    const first = String(cells[0] ?? "").trim();
    const found = header(cells);
    if (found) { columns = found; continue; }
    if (/^(?:Class\s+(?:\d|[LU]\.?K)|[LU]\.?K\.?G\b)/i.test(first) &&
        cells.slice(1).every(v => v == null || v === "")) {
      const girls = /\bgirls\b/i.test(first), boys = /\bboys\b/i.test(first);
      group = { ...registerClass(first.replaceAll(".", "")),
        year: first.match(/\d{4}-\d{4}/)?.[0] ?? null,
        sex: girls === boys ? null : girls ? "FEMALE" : "MALE" };
      continue;
    }
    if (!columns) continue;
    const raw = (field: Field) => cells[columns![field] ?? -1];
    const get = (field: Field) => String(raw(field) ?? "").trim();
    const name = get("name"), roll = get("roll"), mother = get("mother"),
      father = get("father"), address = get("address"), dob = get("birthday");
    if (!name && !roll && !mother && !father && !address && !dob && !get("placement")) continue;
    total++;
    const label = get("placement").replaceAll(".", "").replace(/^class\s+/i, "").toUpperCase();
    let placement = group && { label: group.label, level: group.level };
    if (label) {
      if (!/^(LKG|UKG|(?:1[0-2]|[1-9])[A-Z]?)$/.test(label)) {
        note("Invalid class – use 1E through 10E for English", row); continue;
      }
      try {
        const value = registerClass(label);
        if (group && (group.level !== value.level ||
            (group.label !== label && !(label === group.label + "E")))) {
          note("Conflicting class", row); continue;
        }
        placement = value;
      } catch { note("Invalid class", row); continue; }
    }
    if (!placement) { note("Missing class", row); continue; }
    const year = get("year") || group?.year || null;
    if (year && !/^\d{4}-\d{4}$/.test(year)) { note("Invalid session", row); continue; }
    if (roll && !/^\d{1,12}$/.test(roll)) { note("Invalid roll number", row); continue; }
    const key = registerKey(placement.label, year, roll);
    if (roll) counts.set(key, [...(counts.get(key) ?? []), row]);
    if (!name) { note([dob, mother, father, address].some(Boolean) ? "Missing name" : "Blank", row); continue; }
    const birthday = parseDate(raw("birthday"));
    const gender = get("sex").toLowerCase();
    const sex = !gender ? group?.sex ?? null : ["f","female","girl"].includes(gender) ? "FEMALE" :
      ["m","male","boy"].includes(gender) ? "MALE" : null;
    if (birthday && /[./-]\d{2}$/.test(dob)) note("Check DOB – two-digit year read as 20YY", row);
    if (!birthday) note(dob ? "Check date" : "Missing date", row);
    if (!sex) note("Unknown gender", row);
    if (!year) note("Session not specified", row);
    if (!mother || !father || !address) note("Incomplete family or address", row);
    if (!roll) note(includeMissing ? "Included without roll" : "Skipped without roll", row);
    candidates.push({ ...placement, year, sex, row, roll, name, mother, father, address, birthday });
  }
  if (!columns || !total) throw new Error("Missing register header or data");
  for (const rows of counts.values()) {
    if (rows.length > 1) rows.forEach(row => note("Duplicate roll", row));
  }
  const families = new Map<string, number[]>();
  for (const s of candidates) {
    if (!s.mother || !s.father) continue;
    const key = JSON.stringify([s.name, s.mother, s.father]).toLowerCase();
    families.set(key, [...(families.get(key) ?? []), s.row]);
  }
  for (const matches of families.values()) {
    if (matches.length > 1) matches.forEach(row => note("Review matching student and parent names", row));
  }
  const identities = new Map<string, Entry[]>();
  for (const s of candidates) {
    const k = fallbackKey(s);
    identities.set(k, [...(identities.get(k) ?? []), s]);
  }
  const entries = candidates.filter(s => {
    const matches = identities.get(fallbackKey(s))!;
    if (matches.length > 1 && matches.some(m => !m.roll)) {
      note("Ambiguous identity – review before importing", s.row); return false;
    }
    return s.roll ? counts.get(registerKey(s.label, s.year, s.roll))?.length === 1 : includeMissing;
  });
  return { entries, issues, total };
}
