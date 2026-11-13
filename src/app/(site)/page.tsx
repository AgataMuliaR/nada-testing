import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { listActiveProducts, publishedStoryWhere, toCard } from "@/lib/catalog";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/ProductCard";
import { StoryCard } from "@/components/StoryCard";
import { SocialIcon, ArrowIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export default async function HomePage() {
  const [s, featured, stories] = await Promise.all([
    getSettings(),
    listActiveProducts({ featured: true, take: 8 }),
    // F6: tiga kisah terbit terbaru, otomatis menurut tanggal terbit.
    db.story.findMany({ where: publishedStoryWhere(), orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="wrap grid items-center gap-10 pb-16 pt-10 md:grid-cols-12 md:gap-8 md:pb-24 md:pt-14 lg:min-h-[calc(100svh-4rem)] lg:py-12">
          <div className="md:col-span-6 lg:col-span-5 lg:pr-4">
            <p className="caps enter enter-1 text-deep">{s.siteName} · Abaya</p>
            <h1 className="display enter enter-2 mt-5">{s.heroTitle}</h1>
            <p className="lede enter enter-3 mt-6 max-w-md">{s.heroSubtitle}</p>
            <div className="enter enter-4 mt-9 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                {s.heroCta} <ArrowIcon width={16} height={16} className="nudge" />
              </Link>
              <Link href="/kisah" className="btn-outline">Baca kisahnya</Link>
            </div>
          </div>
          <div className="md:col-span-6 lg:col-span-7">
            <div className="enter-photo photo-frame aspect-[4/3] md:aspect-square lg:aspect-[6/5]">
              {s.heroImage && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.heroImage} alt="Koleksi abaya NADA" width={1600} height={1000} fetchPriority="high" className="h-full w-full object-cover" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Teaser katalog */}
      <section className="section-y border-t border-line/70">
        <div className="wrap">
          <Reveal className="mb-10 flex items-end justify-between gap-4 md:mb-14">
            <div>
              <p className="caps text-deep">Pilihan kami</p>
              <h2 className="h-section mt-3">Koleksi terpilih</h2>
            </div>
            <Link href="/shop" className="caps link-draw hidden pb-2 text-ink hover:text-deep sm:inline">Lihat semua</Link>
          </Reveal>
          {featured.length === 0 ? (
            <p className="text-muted">Koleksi segera hadir.</p>
          ) : (
            <Reveal stagger className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {featured.map((p, i) => <ProductCard key={p.id} p={toCard(p)} priority={i < 4} />)}
            </Reveal>
          )}
          <div className="mt-12 sm:hidden">
            <Link href="/shop" className="btn-outline w-full">Lihat semua koleksi</Link>
          </div>
        </div>
      </section>

      {/* Kisah terbaru */}
      {stories.length > 0 && (
        <section className="section-y bg-sand-soft">
          <div className="wrap">
            <Reveal className="mb-10 flex items-end justify-between gap-4 md:mb-14">
              <div>
                <p className="caps text-deep">Kisah terbaru</p>
                <h2 className="h-section mt-3">Cerita di balik koleksi</h2>
              </div>
              <Link href="/kisah" className="caps link-draw hidden pb-2 text-ink hover:text-deep sm:inline">Semua kisah</Link>
            </Reveal>
            <Reveal stagger className="grid gap-12 md:grid-cols-3 md:gap-8">
              {stories.map((st) => <StoryCard key={st.id} s={st} />)}
            </Reveal>
            <div className="mt-12 sm:hidden">
              <Link href="/kisah" className="btn-outline w-full">Semua kisah</Link>
            </div>
          </div>
        </section>
      )}

      {/* Media sosial */}
      {s.socials.length > 0 && (
        <section className="section-y">
          <div className="wrap grid gap-10 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-5">
              <p className="caps text-deep">Ikuti NADA</p>
              <h2 className="h-section mt-3">Temui kami di media sosial</h2>
            </Reveal>
            <Reveal as="ul" stagger className="border-t border-line md:col-span-7">
              {s.socials.map((so) => (
                <li key={so.url + so.handle} className="border-b border-line">
                  <a
                    href={so.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ikuti NADA di ${so.platform}: ${so.handle}`}
                    className="group flex min-h-20 items-center gap-5 py-4 transition-colors duration-200 hover:text-deep"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-deep transition-colors duration-200 group-hover:border-deep group-hover:bg-deep group-hover:text-white">
                      <SocialIcon platform={so.platform} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="caps block text-muted">{so.platform}</span>
                      <span className="mt-0.5 block truncate font-serif text-2xl leading-tight">{so.handle}</span>
                    </span>
                    <span className="caps hidden text-ink sm:inline">Ikuti</span>
                    <ArrowIcon className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* Ajakan */}
      <section className="border-t border-line/70">
        <Reveal stagger className="wrap grid md:grid-cols-3">
          {[
            { href: "/shop", t: "Belanja", d: "Pilih warna, lihat langsung fotonya." },
            { href: "/kisah", t: "Baca Kisah", d: "Mengenal cerita di balik tiap koleksi." },
            { href: "/contact", t: "Hubungi Kami", d: "Tanya ukuran, bahan, atau pesananmu." },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group flex items-center justify-between gap-6 border-b border-line py-10 md:border-b-0 md:border-l md:px-8 md:py-16 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <span>
                <span className="block font-serif text-[2rem] leading-tight transition-colors duration-200 group-hover:text-deep">{c.t}</span>
                <span className="mt-2 block text-sm text-muted">{c.d}</span>
              </span>
              <ArrowIcon className="shrink-0 text-deep transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          ))}
        </Reveal>
      </section>
    </>
  );
}
