import Menu from "@/components/Menu";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#F7F6F2]">
      <aside className="hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-[#E7E5E4] bg-white p-4 lg:block xl:w-72">
        <Link href="/" className="flex items-center gap-2 px-2">
          <Image
            src="/school-logo.png"
            alt="Shri Krishna Inter College"
            width={36}
            height={36}
            className="h-9 w-9 shrink-0 object-contain"
          />
          <span className="text-[13px] font-semibold leading-5 text-[#1C1917]">
            Shri Krishna Inter College
          </span>
        </Link>

        <Menu />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Navbar />

        <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}