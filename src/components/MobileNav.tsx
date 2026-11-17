"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon, ArrowIcon } from "./Icons";
import { logout } from "@/actions/auth";
import { NAV } from "@/lib/constants";
import { Logogram, Logotype, Shape } from "./Brand";

export function MobileNav({ userName }: { userName: string | null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka menu"
        aria-expanded={open}
        className="icon-btn -ml-2.5"
      >
        <MenuIcon />
      </button>
      {open && (
        <div className="fade-in fixed inset-0 z-50 flex flex-col overflow-hidden bg-ivory" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-plum/12">
            <span className="flex items-center gap-3 text-plum">
              <Logogram className="w-8" />
              <Logotype className="w-[78px]" title="NĀDĀ" />
            </span>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup menu" className="icon-btn -mr-2.5">
              <CloseIcon />
            </button>
          </div>
          <nav className="wrap flex flex-1 flex-col overflow-y-auto pb-10 pt-6">
            <ul>
              {NAV.map((n, i) => {
                const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
                return (
                  <li key={n.href} className={`enter enter-${i + 1} border-b border-line`}>
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      className="flex min-h-16 items-center justify-between font-serif text-[2.1rem] leading-none text-plum"
                    >
                      <span className="flex items-center gap-3">
                        {active && <Shape name="star" className="w-4 text-tangerine" />}
                        {n.label}
                      </span>
                      <ArrowIcon className="text-plum/40" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Logogram className="pointer-events-none absolute -bottom-24 -right-24 w-80 text-blush" />
            <div className="relative mt-auto flex flex-col gap-3 pt-10 text-sm">
              {userName ? (
                <>
                  <Link href="/akun" className="btn-outline">Akun saya ({userName})</Link>
                  <form action={logout}><button className="btn-quiet w-full">Keluar</button></form>
                </>
              ) : (
                <>
                  <Link href="/masuk" className="btn-primary">Masuk</Link>
                  <Link href="/daftar" className="btn-outline">Daftar</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
