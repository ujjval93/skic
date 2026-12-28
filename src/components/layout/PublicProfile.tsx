import Image from "next/image";
import { z } from "zod";

const profile = z.object({
  name: z.string().trim().min(1).max(90),
  photo: z.string().regex(/^\/profiles\/[\w-]+\.(png|jpe?g|webp)$/i).optional(),
});

const field = z.string().trim().min(1).optional();
const teachers = z.array(profile.extend({ subject: field, qualification: field, designation: field }));
const founders = z.array(profile.extend({ designation: field, contribution: field, years: field }));
const toppers = z.array(profile.extend({
  grade: z.union([z.literal(10), z.literal(12)]),
  year: z.number().int().min(1900).max(2100),
  rank: z.number().int().positive(),
  percentage: z.number().min(0).max(100),
}));

// Only explicitly published entries belong here. Never infer board marks from portal scores.
function readList<T>(key: string, schema: z.ZodType<T[]>): T[] {
  const raw = process.env[key];
  if (!raw) return [];
  try {
    const parsed = schema.safeParse(JSON.parse(raw));
    if (parsed.success) return parsed.data;
  } catch {
    // Avoid logging names or marks.
  }
  console.warn("Invalid homepage configuration:", key);
  return [];
}

export const publishedFounders = () => readList("SKIC_PUBLIC_FOUNDERS", founders);
export const publishedTeachers = () => readList("SKIC_PUBLIC_TEACHERS", teachers);
export const publishedToppers = () => readList("SKIC_PUBLIC_TOPPERS", toppers);

export default function PublicProfile({ name, photo, detail }: z.infer<typeof profile> & { detail: string }) {
  const initials = name.split(/\s+/).slice(0, 2).map(part => part[0]).join("");
  return (
    <div className="public-profile">
      {photo ? <Image src={photo} width={64} height={64} alt="" /> :
        <span aria-hidden="true">{initials.toUpperCase()}</span>}
      <div><strong>{name}</strong><p>{detail}</p></div>
    </div>
  );
}
