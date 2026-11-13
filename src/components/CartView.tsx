"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { useCartLines } from "./useCartLines";
import { formatRupiah } from "@/lib/format";
import { ArrowIcon, MinusIcon, PlusIcon, TrashIcon } from "./Icons";

export function CartView() {
  const { setQty, remove } = useCart();
  const { lines, loading, subtotal, blocked } = useCartLines();

  if (loading) {
    return (
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8" role="status">
        <div className="space-y-5 lg:col-span-8">
          {[0, 1].map((i) => (
            <div key={i} className="flex animate-pulse gap-5 border-b border-line pb-6">
              <div className="aspect-[3/4] w-24 rounded-[2px] bg-sand-soft sm:w-28" />
              <div className="flex-1 space-y-3 pt-1">
                <div className="h-5 w-1/2 rounded-[2px] bg-sand-soft" />
                <div className="h-4 w-1/3 rounded-[2px] bg-sand-soft" />
              </div>
            </div>
          ))}
        </div>
        <p className="sr-only">Memuat keranjang…</p>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="panel mt-10 px-6 py-16 text-center md:py-20">
        <p className="font-serif text-[2rem] leading-tight">Keranjangmu masih kosong.</p>
        <p className="mt-3 text-muted">Temukan abaya yang terasa seperti kamu.</p>
        <Link href="/shop" className="btn-primary mt-8">
          Mulai belanja <ArrowIcon width={16} height={16} className="nudge" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12 lg:gap-8">
      <ul className="border-t border-line lg:col-span-8">
        {lines.map((l) => {
          const out = l.stock <= 0;
          return (
            <li key={l.variantId} className="fade-in flex gap-4 border-b border-line py-6 sm:gap-6">
              <Link href={`/shop/${l.slug}`} className="group block w-24 shrink-0 sm:w-28">
                <div className="photo-frame photo-zoom aspect-[3/4]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {l.image && <img src={l.image} alt={`${l.name} warna ${l.colorName}`} className={`h-full w-full object-cover ${out ? "opacity-60" : ""}`} />}
                </div>
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-col gap-1 sm:flex-row sm:justify-between sm:gap-4">
                  <div className="min-w-0">
                    <Link href={`/shop/${l.slug}`} className="font-serif text-[1.5rem] leading-tight transition-colors duration-200 hover:text-deep">{l.name}</Link>
                    <p className="mt-1.5 flex items-center gap-2 text-sm text-muted">
                      <span className="inline-block size-3.5 shrink-0 rounded-full border border-black/10" style={{ backgroundColor: l.colorHex }} aria-hidden />
                      {l.colorName} · Ukuran {l.size}
                    </p>
                  </div>
                  <p className="price text-sm sm:text-[15px]">{formatRupiah(l.price)}</p>
                </div>

                {out ? (
                  <p role="alert" className="mt-3 text-sm font-medium text-ink">Varian ini sudah habis. Hapus dari keranjang untuk melanjutkan.</p>
                ) : (
                  <p className="mt-2 text-xs text-muted">Stok tersisa {l.stock}</p>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                  <div className="inline-flex items-center rounded-[2px] border border-line bg-paper" role="group" aria-label={`Jumlah ${l.name}`}>
                    <button type="button" aria-label="Kurangi jumlah" onClick={() => setQty(l.variantId, l.qty - 1)} className="grid size-11 place-items-center transition-colors duration-200 hover:bg-sand-soft active:bg-sand"><MinusIcon width={16} /></button>
                    <span key={l.qty} className="price pop w-8 text-center text-sm">{l.qty}</span>
                    <button type="button" aria-label="Tambah jumlah" disabled={l.qty >= l.stock} onClick={() => setQty(l.variantId, l.qty + 1)} className="grid size-11 place-items-center transition-colors duration-200 hover:bg-sand-soft active:bg-sand disabled:opacity-40 disabled:hover:bg-transparent"><PlusIcon width={16} /></button>
                  </div>
                  <button type="button" onClick={() => remove(l.variantId)} className="btn-quiet -mr-3 text-sm">
                    <TrashIcon width={16} /> Hapus
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <aside className="panel h-fit p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-4">
        <h2 className="text-[1.75rem] leading-tight">Ringkasan</h2>
        <dl className="mt-6 space-y-3 text-[15px]">
          <div className="flex justify-between gap-4"><dt className="text-muted">Subtotal</dt><dd className="price">{formatRupiah(subtotal)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Ongkos kirim</dt><dd className="text-right text-muted">Dihitung di checkout</dd></div>
        </dl>
        <Link href="/checkout" aria-disabled={blocked} className={`btn-primary mt-8 w-full ${blocked ? "pointer-events-none opacity-50" : ""}`}>
          Lanjut ke checkout <ArrowIcon width={16} height={16} className="nudge" />
        </Link>
        <p className="mt-4 text-xs leading-relaxed text-muted">Kamu perlu masuk ke akun untuk menyelesaikan pesanan.</p>
      </aside>
    </div>
  );
}
