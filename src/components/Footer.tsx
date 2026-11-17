import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { SocialIcon } from "./Icons";
import { Logogram, Logotype } from "./Brand";

export async function Footer() {
  const s = await getSettings();
  return (
    <footer className="mt-24 bg-plum text-sunshine md:mt-32">
      {/* Pita pola brand (quatrefoil) */}
      <div aria-hidden className="pattern-quatrefoil h-14 text-blush/35" />

      <div className="wrap grid gap-12 pb-12 pt-16 md:grid-cols-12 md:gap-8 md:pt-20">
        <div className="md:col-span-5">
          <Link href="/" aria-label="NĀDĀ — Beranda" className="inline-flex items-center gap-5 text-sunshine">
            <Logogram className="spin-hover w-14" />
            <Logotype tagline className="w-[200px]" />
          </Link>
          <p className="mt-8 max-w-sm text-[15px] leading-relaxed text-sunshine/80">{s.tagline}</p>
        </div>
        <nav aria-label="Jelajahi" className="md:col-span-2">
          <p className="caps mb-4 text-blush">Jelajahi</p>
          <ul className="space-y-2.5 text-[15px]">
            <li><Link href="/shop" className="link-draw hover:text-blush">Shop</Link></li>
            <li><Link href="/kisah" className="link-draw hover:text-blush">Kisah</Link></li>
            <li><Link href="/contact" className="link-draw hover:text-blush">Contact</Link></li>
            <li><Link href="/akun" className="link-draw hover:text-blush">Akun &amp; pesanan</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="caps mb-4 text-blush">Hubungi kami</p>
          <ul className="space-y-2.5 text-[15px]">
            {s.address && <li>{s.address}</li>}
            {s.hours && <li className="text-sunshine/75">{s.hours}</li>}
            {s.contactEmail && (
              <li><a className="link-draw break-all hover:text-blush" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></li>
            )}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="caps mb-4 text-blush">Ikuti kami</p>
          <ul className="space-y-2.5 text-[15px]">
            {s.socials.map((so) => (
              <li key={so.url + so.handle}>
                <a href={so.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-2.5 transition-colors duration-200 hover:text-blush">
                  <SocialIcon platform={so.platform} width={18} height={18} />
                  <span className="link-draw capitalize">{so.platform}</span>
                  <span className="sr-only">{so.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="flex flex-wrap items-center justify-between gap-2 border-t border-sunshine/20 py-6 text-xs text-sunshine/70">
          <span>© {new Date().getFullYear()} NĀDĀ. Semua hak dilindungi.</span>
          <span className="accent text-sm text-blush">Nafahatul Huda — the breeze of guidance</span>
        </p>
      </div>
    </footer>
  );
}
