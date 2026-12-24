import { auth } from "@clerk/nextjs/server";
import { notFound } from "next/navigation";
import RegisterUpload from "./RegisterUpload";

export default async function ImportPage() {
  const { userId, sessionClaims } = await auth();
  if (!userId || (sessionClaims?.metadata as { role?: string })?.role !== "admin") notFound();
  return <RegisterUpload />;
}
