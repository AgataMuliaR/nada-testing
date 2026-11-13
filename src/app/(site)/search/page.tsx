import type { Metadata } from "next";
import Link from "next/link";
import { searchCatalog, toCard } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { StoryCard } from "@/components/StoryCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { title: "Hasil pencarian", robots: { index: false } };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = ((await searchParams).q ?? "").trim().slice(0, 80);
  const { products, stories } = await searchCatalog(q);
  const none = products.length === 0 && stories.length === 0;

  return (
    <div className="wrap page-top">
      <header className="border-b border-line pb-8">
        <p className="caps enter enter-1 text-deep">Pencarian</p>
        <h1 className="h-page enter enter-2 mt-3 break-words">{q ? <>Hasil untuk “{q}”</> : "Cari di NADA"}</h1>
        {q && !none && (
          <p className="enter enter-3 mt-4 text-sm text-muted">
            {products.length} produk · {stories.length} kisah
          </p>
        )}
      </header>

      {!q && <p className="lede mt-8">Ketik kata kunci di kolom pencarian pada header.</p>}

      {q && none && (
        <div className="panel mt-10 px-6 py-14 text-center">
          <p className="font-serif text-[2rem] leading-tight">Belum ada yang cocok dengan “{q}”.</p>
          <p className="mt-3 text-muted">Coba kata lain, misalnya nama warna atau kategori.</p>
          <Link href="/shop" className="btn-primary mt-8">Lihat semua koleksi</Link>
        </div>
      )}

      {products.length > 0 && (
        <section className="mt-12" aria-labelledby="hasil-produk">
          <h2 id="hasil-produk" className="mb-8 text-[2rem] leading-tight">Produk <span className="price font-sans text-base text-muted">({products.length})</span></h2>
          <Reveal stagger className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {products.map((p) => <ProductCard key={p.id} p={toCard(p)} />)}
          </Reveal>
        </section>
      )}

      {stories.length > 0 && (
        <section className="mt-20 border-t border-line pt-12" aria-labelledby="hasil-kisah">
          <h2 id="hasil-kisah" className="mb-8 text-[2rem] leading-tight">Kisah <span className="price font-sans text-base text-muted">({stories.length})</span></h2>
          <Reveal stagger className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {stories.map((s) => <StoryCard key={s.id} s={s} />)}
          </Reveal>
        </section>
      )}
    </div>
  );
}
