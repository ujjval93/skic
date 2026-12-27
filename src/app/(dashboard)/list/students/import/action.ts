"use server";

import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { importRegister } from "@/lib/importRegister";
import { createHash } from "node:crypto";

export async function uploadRegister(form: FormData) {
  const { userId, sessionClaims } = await auth();
  if (!userId || (sessionClaims?.metadata as { role?: string })?.role !== "admin")
    return { error: "Administrator access required." };
  const file = form.get("register");
  if (!(file instanceof File) || !file.name.toLowerCase().endsWith(".xlsx") || file.size > 800000)
    return { error: "Select an Excel .xlsx register under 800 KB." };
  const bytes = Buffer.from(await file.arrayBuffer());
  const includeMissing = form.get("includeMissing") === "on";
  const digest = createHash("sha256").update(String(includeMissing)).update(bytes).digest("hex");
  const save = form.get("confirm") === digest;
  try {
    const report = await importRegister(bytes, save, includeMissing);
    if (report.saved) {
      revalidatePath("/list/students");
      revalidatePath("/admin");
    }
    return { report, digest };
  } catch {
    return { error: "Import failed. Check the worksheet headings, database connection and migrations. Preview again before retrying." };
  }
}
