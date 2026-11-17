import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { UserIcon } from "./Icons";
import { SearchBar } from "./SearchBar";
import { CartLink } from "./CartLink";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { Logogram, Logotype } from "./Brand";

function BrandLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="NĀDĀ — Beranda" className={`items-center gap-3 text-plum ${className}`}>
      <Logogram className="spin-hover w-8 md:w-9" />
      <Logotype className="w-[78px] md:w-[88px]" />
    </Link>
  );
}

export async function Header() {
  const user = await getCurrentUser();
  return (
    <header className="sticky top-0 z-40 h-[var(--header-h)] border-b border-plum/12 bg-ivory/95 backdrop-blur-sm">
      <div className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center gap-2 md:grid-cols-[auto_1fr_auto] md:gap-10">
        <div className="flex items-center">
          <MobileNav userName={user?.name ?? null} />
          <BrandLink className="hidden md:flex" />
        </div>

        {/* Logo di tengah pada layar kecil, menu di tengah pada desktop */}
        <BrandLink className="flex md:hidden" />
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
