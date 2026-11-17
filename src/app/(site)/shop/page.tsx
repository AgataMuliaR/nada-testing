import type { Metadata } from "next";
import Link from "next/link";
import { listActiveProducts, toCard } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Shop",
  description: "Seluruh koleksi abaya NADA. Pilih warna dan lihat langsung fotonya.",
};

const SORTS = [
  { key: "terbaru", label: "Terbaru" },
  { key: "termurah", label: "Harga terendah" },
  { key: "termahal", label: "Harga tertinggi" },
] as const;

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ urut?: string }> }) {
  const { urut } = await searchParams;
  const sort = SORTS.find((s) => s.key === urut)?.key ?? "terbaru";
  const products = await listActiveProducts({ sort });

  return (
    <div className="wrap page-top">
      <header className="grid gap-8 border-b border-line pb-8 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <p className="eyebrow enter enter-1">Shop</p>
          <h1 className="h-page enter enter-2 mt-4">Semua <span className="accent">koleksi</span></h1>
        </div>
        <div className="enter enter-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:col-span-5 md:justify-end">
          <p className="text-sm text-muted md:hidden">{products.length} produk</p>
          <nav aria-label="Urutkan produk" className="flex flex-wrap gap-x-6 gap-y-2">
            {SORTS.map((s) => (
              <Link
                key={s.key}
                href={s.key === "terbaru" ? "/shop" : `/shop?urut=${s.key}`}
                aria-current={sort === s.key ? "true" : undefined}
                className={`link-draw flex min-h-11 items-end pb-1 text-sm transition-colors duration-200 hover:text-deep ${
                  sort === s.key ? "!bg-[length:100%_1px] text-deep" : "text-muted"
                }`}
              >
                {s.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <p className="mt-4 hidden text-sm text-muted md:block">{products.length} produk</p>

      {products.length === 0 ? (
        <p className="mt-16 text-center text-muted">Belum ada produk. Segera hadir.</p>
      ) : (
        <Reveal stagger className="mt-8 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 md:mt-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-16">
          {products.map((p, i) => <ProductCard key={p.id} p={toCard(p)} priority={i < 4} />)}
        </Reveal>
      )}
    </div>
  );
}
