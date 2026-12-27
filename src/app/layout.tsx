import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "Shri Krishna Inter College",
  description: "School Management System for Shri Krishna Inter College",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider taskUrls={{ "reset-password": "/change-password" }}>
      <html lang="en" suppressHydrationWarning>
        <body className={plusJakartaSans.className}>
          {children}
          <ToastContainer
            position="bottom-right"
            theme="dark"
          />
        </body>
      </html>
    </ClerkProvider>
  );
}