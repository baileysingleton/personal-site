import type { Metadata } from "next";
import "./globals.css";
import { LogoMarquee } from "../components/LogoMarquee";
import { HeaderNav } from "../components/HeaderNav";

export const metadata: Metadata = {
  title: "Personal Site",
  description: "Personal website and photography portfolio"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        <header className="border-b border-[#EE005A]/40 bg-[#012641]">
          <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-4">
            <div className="w-full text-center">
              <LogoMarquee />
            </div>
            <HeaderNav />
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
