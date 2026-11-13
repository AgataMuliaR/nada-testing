import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { UserIcon } from "./Icons";
import { SearchBar } from "./SearchBar";
import { CartLink } from "./CartLink";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export async function Header() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-line/70 bg-ivory">
      <div className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center gap-2 md:grid-cols-[auto_1fr_auto] md:gap-10">
        <div className="flex items-center">
          <MobileNav userName={user?.name ?? null} />
          <Link
            href="/"
            className="hidden font-serif text-[1.75rem] font-medium leading-none tracking-[0.22em] transition-colors duration-200 hover:text-deep md:block"
            aria-label="NADA — Beranda"
          >
            NADA
          </Link>
        </div>

        {/* Logo di tengah pada layar kecil, menu di tengah pada desktop */}
        <Link
          href="/"
          className="font-serif text-[1.6rem] font-medium leading-none tracking-[0.22em] md:hidden"
          aria-label="NADA — Beranda"
        >
          NADA
        </Link>
        <div className="hidden justify-center md:flex">
          <NavLinks />
        </div>

        <div className="flex items-center justify-end">
          <SearchBar />
          <CartLink />
          <Link
            href={user ? "/akun" : "/masuk"}
            aria-label={user ? `Akun ${user.name}` : "Masuk"}
            className="icon-btn hidden sm:grid"
          >
            <UserIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}
