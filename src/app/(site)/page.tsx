import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { listActiveProducts, publishedStoryWhere, toCard } from "@/lib/catalog";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/ProductCard";
import { StoryCard } from "@/components/StoryCard";
import { SocialIcon, ArrowIcon } from "@/components/Icons";
import { Logogram, NunMark, Shape, type ShapeName } from "@/components/Brand";

// Warna lingkaran ikon media sosial bergiliran mengikuti palet brand.
const SOCIAL_TONES = [
  "bg-plum text-sunshine",
  "bg-tangerine text-ink",
  "bg-sky text-plum",
  "bg-lime text-ink",
];

const PATHS: { href: string; t: string; d: string; tone: string; shape: ShapeName; shapeTone: string }[] = [
  { href: "/shop", t: "Belanja", d: "Pilih warna, lihat langsung fotonya.", tone: "bg-blush", shape: "clover", shapeTone: "text-tangerine" },
  { href: "/kisah", t: "Baca Kisah", d: "Cerita di balik setiap koleksi.", tone: "bg-sky", shape: "star", shapeTone: "text-plum" },
  { href: "/contact", t: "Hubungi Kami", d: "Tanya ukuran, bahan, atau pesananmu.", tone: "bg-lime", shape: "spark", shapeTone: "text-sunshine" },
];

export default async function HomePage() {
  const [s, featured, stories] = await Promise.all([
    getSettings(),
    listActiveProducts({ featured: true, take: 8 }),
    // F6: tiga kisah terbit terbaru, otomatis menurut tanggal terbit.
    db.story.findMany({ where: publishedStoryWhere(), orderBy: { publishedAt: "desc" }, take: 3 }),
  ]);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-12 pb-16 pt-10 md:grid-cols-12 md:gap-8 md:pb-20 md:pt-14 lg:min-h-[calc(100svh-var(--header-h))] lg:py-10">
          <div className="md:col-span-6 lg:pr-6">
            <p className="eyebrow enter enter-1">Abaya · Koleksi NĀDĀ</p>
            <p className="accent enter enter-2 mt-7 text-[1.75rem] leading-none text-plum md:text-[2.1rem]">
              A Call to Modesty and Faith
            </p>
            <h1 className="display enter enter-3 mt-4 text-plum">{s.heroTitle}</h1>
            <p className="lede enter enter-4 mt-6 max-w-md">{s.heroSubtitle}</p>
            <div className="enter enter-5 mt-10 flex flex-wrap gap-3">
              <Link href="/shop" className="btn-primary">
                {s.heroCta} <ArrowIcon width={16} height={16} className="nudge" />
              </Link>
              <Link href="/kisah" className="btn-outline">Baca kisahnya</Link>
            </div>
          </div>

          <div className="relative md:col-span-6">
            <div className="relative mx-auto w-full max-w-[30rem]">
              {/* Bingkai lengkung = bentuk label (tag) NĀDĀ */}
              <div className="enter-photo arch relative aspect-[4/5] overflow-hidden bg-blush lg:max-h-[calc(100svh-var(--header-h)-6rem)] lg:w-full">
                {s.heroImage && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.heroImage} alt="Koleksi abaya NĀDĀ" width={1600} height={1000} fetchPriority="high" className="h-full w-full object-cover" />
                )}
              </div>
              <Logogram className="enter-bloom absolute -bottom-8 left-0 w-24 text-tangerine sm:-left-6 sm:w-28 md:-left-12 md:w-36" />
              <Shape name="star" className="enter-bloom absolute right-1 top-10 w-11 text-lime sm:-right-2 sm:w-12 md:-right-6 md:w-16" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Koleksi terpilih ---------- */}
      <section className="section-y border-t border-plum/10">
        <div className="wrap">
          <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
            <div>
              <p className="eyebrow">Pilihan kami</p>
              <h2 className="h-section mt-4">
                Koleksi <span className="accent">terpilih</span>
              </h2>
            </div>
            <Link href="/shop" className="caps link-draw hidden pb-2 text-deep sm:inline">Lihat semua</Link>
          </div>
          {featured.length === 0 ? (
            <p className="text-muted">Koleksi segera hadir.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {featured.map((p, i) => <ProductCard key={p.id} p={toCard(p)} priority={i < 4} />)}
            </div>
          )}
          <div className="mt-12 sm:hidden">
            <Link href="/shop" className="btn-outline w-full">Lihat semua koleksi</Link>
          </div>
        </div>
      </section>

      {/* ---------- Makna nama: Nun + bunga = NĀDĀ ---------- */}
      <section className="relative overflow-hidden bg-plum text-sunshine">
        <div aria-hidden className="pattern-quatrefoil absolute inset-y-0 right-0 hidden w-[42%] text-blush/15 lg:block" />
        <div className="wrap section-y relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6">
            <p className="caps text-blush">Makna nama</p>
            <h2 className="mt-4 font-serif text-[clamp(2.1rem,1.6rem+1.8vw,3rem)] leading-[1.08] text-sunshine">
              Nādā, dari <span className="accent text-blush">Nafahatul Huda:</span> hembusan petunjuk.
            </h2>
            <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-sunshine/85">
              Kami membuat abaya untuk muslimah yang ingin berpakaian santun tanpa kehilangan keanggunan.
              Logo kami adalah empat huruf Nun yang mekar menjadi bunga: ajakan pada kebaikan yang lembut,
              seperti bunga yang menebar harum tanpa perlu memaksa.
            </p>
            <Link href="/kisah" className="btn-light mt-10">
              Baca kisah kami <ArrowIcon width={16} height={16} className="nudge" />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 text-center sm:gap-4">
              <div>
                <NunMark className="mx-auto h-24 text-blush sm:h-32" />
                <p className="mt-5 font-serif text-xl">Nun</p>
                <p className="mt-1 text-lg text-blush" lang="ar" dir="rtl">نادى</p>
              </div>
              <span aria-hidden className="font-serif text-4xl text-lime">+</span>
              <div>
                <Shape name="clover" className="mx-auto w-20 text-tangerine sm:w-28" />
                <p className="mt-5 font-serif text-xl">Bunga</p>
                <p className="mt-1 text-lg text-blush" lang="ar" dir="rtl">رائحة الطيب</p>
              </div>
              <span aria-hidden className="font-serif text-4xl text-lime">=</span>
              <div>
                <Logogram className="spin-hover mx-auto w-24 text-sunshine sm:w-32" />
                <p className="mt-5 font-serif text-xl">NĀDĀ</p>
                <p className="accent mt-1 text-lg text-blush">Nafahatul Huda</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Kisah terbaru ---------- */}
      {stories.length > 0 && (
        <section className="section-y bg-sand-soft">
          <div className="wrap">
            <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
              <div>
                <p className="eyebrow">Kisah terbaru</p>
                <h2 className="h-section mt-4">
                  Cerita di balik <span className="accent">koleksi</span>
                </h2>
              </div>
              <Link href="/kisah" className="caps link-draw hidden pb-2 text-deep sm:inline">Semua kisah</Link>
            </div>
            <div className="grid gap-12 md:grid-cols-3 md:gap-8">
              {stories.map((st) => <StoryCard key={st.id} s={st} />)}
            </div>
            <div className="mt-12 sm:hidden">
              <Link href="/kisah" className="btn-outline w-full">Semua kisah</Link>
            </div>
          </div>
        </section>
      )}

      {/* ---------- Label & doa ---------- */}
      <section className="section-y">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div className="lg:col-span-6">
            <div className="flex items-end justify-center gap-4 rounded-[2rem] bg-lime px-6 py-10 sm:gap-6 sm:px-10 sm:py-14">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/tag-front.webp" alt="Label NĀDĀ sisi depan: logotype dan tagline" width={720} height={864} loading="lazy" className="w-[44%] max-w-[15rem]" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/tag-back.webp" alt="Label NĀDĀ sisi belakang: doa memakai pakaian baru" width={720} height={864} loading="lazy" className="w-[44%] max-w-[15rem]" />
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">Di setiap label</p>
            <h2 className="h-section mt-4">
              Doa memakai pakaian baru, <span className="accent">terselip di tiap helai.</span>
            </h2>
            <blockquote className="mt-8 border-l-2 border-lime pl-6">
              <p className="accent text-[1.35rem] leading-snug text-plum">
                “Ya Allah, hanya milik-Mu lah segala pujian. Engkaulah yang memberi pakaian ini kepadaku.
                Aku mohon kepada-Mu agar memperoleh kebaikan dari pakaian ini dan kebaikan yang ia diciptakan
                karenanya. Aku berlindung kepada-Mu dari kejahatannya dan kejahatan yang diciptakan karenanya.”
              </p>
              <footer className="mt-4 text-sm text-muted">HR. Abu Daud no. 4020 dan At-Tirmidzi no. 1767</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ---------- Media sosial ---------- */}
      {s.socials.length > 0 && (
        <section className="section-y border-t border-plum/10">
          <div className="wrap grid gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-5">
              <p className="eyebrow">Ikuti NĀDĀ</p>
              <h2 className="h-section mt-4">
                Temui kami di <span className="accent">media sosial</span>
              </h2>
            </div>
            <ul className="border-t border-line md:col-span-7">
              {s.socials.map((so, i) => (
                <li key={so.url + so.handle} className="border-b border-line">
                  <a
                    href={so.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ikuti NĀDĀ di ${so.platform}: ${so.handle}`}
                    className="group flex min-h-20 items-center gap-5 py-4 transition-colors duration-200 hover:text-deep"
                  >
                    <span className={`grid size-12 shrink-0 place-items-center rounded-full transition-transform duration-300 ease-[var(--ease-calm)] group-hover:scale-105 ${SOCIAL_TONES[i % SOCIAL_TONES.length]}`}>
                      <SocialIcon platform={so.platform} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="caps block text-muted">{so.platform}</span>
                      <span className="mt-0.5 block truncate font-serif text-2xl leading-tight text-plum">{so.handle}</span>
                    </span>
                    <span className="caps hidden text-deep sm:inline">Ikuti</span>
                    <ArrowIcon className="shrink-0 text-deep transition-transform duration-200 group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- Jalan pintas: ubin warna palet brand ---------- */}
      <section className="wrap">
        <div className="grid gap-4 md:grid-cols-3">
          {PATHS.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={`group relative flex min-h-56 flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 text-ink transition-transform duration-300 ease-[var(--ease-calm)] hover:-translate-y-0.5 md:p-8 ${c.tone}`}
            >
              <Shape name={c.shape} className={`absolute -right-6 -top-6 w-32 transition-transform duration-700 ease-[var(--ease-calm)] group-hover:rotate-45 ${c.shapeTone}`} />
              <ArrowIcon className="relative mt-auto mb-6 text-ink transition-transform duration-200 group-hover:translate-x-1" />
              <span className="relative">
                <span className="block font-serif text-[2rem] leading-tight text-ink">{c.t}</span>
                <span className="mt-1 block text-[15px] text-ink/80">{c.d}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
