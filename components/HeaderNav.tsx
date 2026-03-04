"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/running", label: "Running" },
  { href: "/testing", label: "Testing" },
] as const;

export function HeaderNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-3 flex items-center justify-center gap-8 text-sm font-medium text-neutral-100">
      {navLinks.map(({ href, label }) => {
        const isActive =
          href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`header-nav-link transition-colors hover:text-[#EE005A] ${
              isActive ? "header-nav-link--active" : ""
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
