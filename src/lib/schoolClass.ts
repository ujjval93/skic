export function gradeLabel(level: number) {
  return level === -1 ? "LKG" : level === 0 ? "UKG" : String(level);
}

export function classLevel(label: string) {
  return label === "LKG" ? -1 : label === "UKG" ? 0 : parseInt(label, 10);
}

export function registerClass(heading: string) {
  const match = heading.trim().toUpperCase().match(
    /^(?:CLASS\s+)?(LKG|UKG|1[0-2]|[1-9])(?:[ -]?([A-Z]))?\b/
  );
  if (!match) throw new Error("Invalid class heading");
  const [, base, section] = match;
  const level = classLevel(base);
  const english = section === "E" || /\bEnglish\s+medium\b/i.test(heading);
  if ((english && (level > 10 || (section && section !== "E"))) ||
      (level < 1 && section && section !== "E")) throw new Error("Invalid English class");
  return { level, label: base + (level < 1 ? "" : english ? "E" : section ?? "") };
}
