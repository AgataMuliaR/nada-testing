import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { productInclude, publishedStoryWhere, toCard } from "@/lib/catalog";
import { formatDate } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";
import { ArrowIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

async function load(slug: string) {
  return db.story.findFirst({
    where: { slug, ...publishedStoryWhere() },
    include: { products: { where: { status: "ACTIVE" }, include: productInclude } },
  });
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = await load((await params).slug);
  if (!s) return { title: "Kisah tidak ditemukan" };
  return {
    title: s.title,
    description: s.excerpt,
    openGraph: { type: "article", images: s.cover ? [s.cover] : undefined },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = await load((await params).slug);
  if (!s) notFound();

  return (
    <article className="page-top">
      <header className="wrap max-w-3xl text-center">
        <p className="caps enter enter-1 text-deep">
          <Link href="/kisah" className="link-draw transition-colors duration-200 hover:text-deep-dark">Kisah</Link>
          <span aria-hidden className="mx-2 text-stone">·</span>
          {formatDate(s.publishedAt)}
        </p>
        <h1 className="h-page enter enter-2 mt-5">{s.title}</h1>
        {s.excerpt && <p className="lede enter enter-3 mx-auto mt-6 max-w-xl">{s.excerpt}</p>}
      </header>

      {s.cover && (
        <div className="wrap mt-10 max-w-5xl md:mt-14">
          <div className="enter-photo photo-frame aspect-[3/2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.cover} alt="" width={1200} height={800} className="h-full w-full object-cover" />
          </div>
        </div>
      )}

      {/* Isi sudah disanitasi di server saat disimpan (lihat cleanStoryHtml). */}
      <div className="wrap mt-12 max-w-[42rem] md:mt-16">
        <div className="prose-nada" dangerouslySetInnerHTML={{ __html: s.body }} />
        {s.products.length > 0 && (
          <div className="mt-12 border-t border-line pt-10 text-center">
            <Link href={`/shop/${s.products[0].slug}`} className="btn-primary">
              Lihat koleksi ini <ArrowIcon width={16} height={16} className="nudge" />
            </Link>
          </div>
        )}
      </div>

      {s.products.length > 1 && (
        <section className="section-y mt-16 bg-sand-soft">
          <div className="wrap">
            <Reveal>
              <p className="caps text-deep">Dari kisah ini</p>
              <h2 className="h-section mb-10 mt-3">Koleksi dalam kisah ini</h2>
            </Reveal>
            <Reveal stagger className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {s.products.map((p) => <ProductCard key={p.id} p={toCard(p)} />)}
            </Reveal>
          </div>
        </section>
      )}

      <div className={`wrap max-w-[42rem] ${s.products.length > 1 ? "mt-12" : "mt-16"}`}>
        <div className={s.products.length > 1 ? "" : "border-t border-line pt-8"}>
          <Link href="/kisah" className="caps link-draw text-ink transition-colors duration-200 hover:text-deep">← Semua kisah</Link>
        </div>
      </div>
    </article>
  );
}
