import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { SocialIcon } from "./Icons";

export async function Footer() {
  const s = await getSettings();
  return (
    <footer className="mt-24 bg-sand md:mt-32">
      <div className="wrap grid gap-12 pb-12 pt-16 md:grid-cols-12 md:gap-8 md:pt-20">
        <div className="md:col-span-5">
          <p className="font-serif text-[2.75rem] leading-none tracking-[0.22em]">NADA</p>
          <p className="mt-5 max-w-xs font-serif text-xl leading-snug text-muted">{s.tagline}</p>
        </div>
        <nav aria-label="Jelajahi" className="md:col-span-2">
          <p className="caps mb-4 text-muted">Jelajahi</p>
          <ul className="space-y-2.5 text-[15px]">
            <li><Link href="/shop" className="link-draw hover:text-deep">Shop</Link></li>
            <li><Link href="/kisah" className="link-draw hover:text-deep">Kisah</Link></li>
            <li><Link href="/contact" className="link-draw hover:text-deep">Contact</Link></li>
            <li><Link href="/akun" className="link-draw hover:text-deep">Akun &amp; pesanan</Link></li>
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="caps mb-4 text-muted">Hubungi kami</p>
          <ul className="space-y-2.5 text-[15px] text-ink">
            {s.address && <li>{s.address}</li>}
            {s.hours && <li className="text-muted">{s.hours}</li>}
            {s.contactEmail && (
              <li><a className="link-draw break-all hover:text-deep" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></li>
            )}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="caps mb-4 text-muted">Ikuti kami</p>
          <ul className="space-y-2.5 text-[15px]">
            {s.socials.map((so) => (
              <li key={so.url + so.handle}>
                <a href={so.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 transition-colors duration-200 hover:text-deep">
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
        <p className="border-t border-stone/30 py-6 text-xs text-muted">
          © {new Date().getFullYear()} NADA. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
