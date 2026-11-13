"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/constants";

/** Menu utama desktop; menandai halaman aktif dengan garis bawah. */
export function NavLinks() {
  const path = usePathname();
  return (
    <nav aria-label="Menu utama" className="hidden items-center gap-10 md:flex">
      {NAV.map((n) => {
        const active = n.href === "/" ? path === "/" : path.startsWith(n.href);
        return (
          <Link
            key={n.href}
            href={n.href}
            aria-current={active ? "page" : undefined}
            className={`caps link-draw transition-colors duration-200 hover:text-deep ${active ? "text-deep" : "text-ink"}`}
          >
            {n.label}
          </Link>
        );
      })}
    </nav>
  );
}
