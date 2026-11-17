"use client";

import { useState } from "react";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import { useCart } from "./CartProvider";
import { ArrowIcon, CheckIcon, MinusIcon, PlusIcon } from "./Icons";
import type { DetailColor } from "@/lib/catalog";

type Props = {
  name: string;
  price: number;
  category: string;
  description: string;
  material: string;
  colors: DetailColor[];
  initialColorId?: number;
  stories: { slug: string; title: string }[];
};

export function ProductView({ name, price, category, description, material, colors, initialColorId, stories }: Props) {
  const startIdx = Math.max(0, colors.findIndex((c) => c.id === initialColorId));
  const [ci, setCi] = useState(startIdx);
  const [ii, setIi] = useState(0);
  const [variantId, setVariantId] = useState<number | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);
  const { add } = useCart();

  const color = colors[ci];
  const variant = color?.variants.find((v) => v.id === variantId) ?? null;
  const soldOut = !color || color.variants.every((v) => v.stock <= 0);

  function pickColor(i: number) {
    setCi(i);
    setIi(0);
    setAdded(false);
    // Pertahankan ukuran yang sama bila masih tersedia pada warna baru.
    const prev = color?.variants.find((v) => v.id === variantId)?.size;
    const same = colors[i].variants.find((v) => v.size === prev && v.stock > 0);
    setVariantId(same?.id ?? null);
    setQty(1);
  }

  function addToCart() {
    if (!variant) {
      setNeedSize(true);
      return;
    }
    add(variant.id, qty);
    setAdded(true);
  }

  const stockState = soldOut ? "out" : variant ? (variant.stock <= 3 ? "low" : "ok") : "none";

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Galeri foto per warna */}
      <div className="lg:col-span-7">
        <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
          <div className="photo-frame aspect-[3/4] flex-1">
            {color?.images[ii] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={color.images[ii]} src={color.images[ii]} alt={`${name} warna ${color.name}, foto ${ii + 1}`} width={900} height={1200} className="fade-in h-full w-full object-cover" />
            )}
          </div>
          {color && color.images.length > 1 && (
            <ul className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:flex lg:w-20 lg:shrink-0 lg:flex-col lg:gap-3">
              {color.images.map((src, i) => (
                <li key={src}>
                  <button
                    type="button"
                    onClick={() => setIi(i)}
                    aria-label={`Lihat foto ${i + 1}`}
                    aria-current={i === ii}
                    className={`relative block aspect-[3/4] w-full overflow-hidden rounded-lg bg-sand-soft transition-opacity duration-200 after:absolute after:inset-0 after:rounded-lg after:border after:transition-colors after:duration-200 ${
                      i === ii ? "after:border-ink" : "opacity-70 after:border-transparent hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Info & pembelian */}
      <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-24">
        <p className="eyebrow enter enter-1">{category}</p>
        <h1 className="h-page enter enter-2 mt-3">{name}</h1>
        <p className="price enter enter-3 mt-4 text-xl">{formatRupiah(price)}</p>

        {description && <p className="mt-6 whitespace-pre-line text-[15px] leading-relaxed text-ink/90">{description}</p>}

        <fieldset className="mt-8 border-t border-line pt-6">
          <legend className="sr-only">Warna</legend>
          <p className="text-sm font-medium" aria-hidden>
            Warna <span className="ml-1 font-normal text-muted">{color?.name}</span>
          </p>
          <div className="-ml-1.5 mt-2 flex flex-wrap gap-1">
            {colors.map((c, i) => {
              const out = c.variants.every((v) => v.stock <= 0);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => pickColor(i)}
                  aria-label={`Warna ${c.name}${out ? " (habis)" : ""}`}
                  aria-pressed={i === ci}
                  title={c.name}
                  className="group/sw grid size-11 place-items-center rounded-full"
                >
                  <span
                    className={`relative block size-7 rounded-full border border-black/10 transition-[transform,box-shadow] duration-200 ease-[var(--ease-calm)] group-hover/sw:scale-110 ${
                      i === ci ? "shadow-[0_0_0_3px_var(--color-ivory),0_0_0_4px_var(--color-deep)]" : ""
                    } ${out ? "opacity-40" : ""}`}
                    style={{ backgroundColor: c.hex }}
                  >
                    {out && <span aria-hidden className="absolute left-1/2 top-1/2 h-px w-8 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-ink/60" />}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="mt-6">
          <legend className="text-sm font-medium">Ukuran</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {color?.variants.map((v) => {
              const out = v.stock <= 0;
              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={out}
                  onClick={() => {
                    setVariantId(v.id);
                    setNeedSize(false);
                    setAdded(false);
                    setQty((q) => Math.min(q, v.stock));
                  }}
                  aria-pressed={v.id === variantId}
                  className={`min-h-12 min-w-14 rounded-lg border px-4 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px ${
                    v.id === variantId
                      ? "border-deep bg-blush font-semibold text-plum shadow-[inset_0_0_0_1px_var(--color-deep)]"
                      : "border-line bg-paper hover:border-deep hover:bg-blush/40"
                  } ${out ? "cursor-not-allowed text-stone line-through hover:border-line active:translate-y-0" : ""}`}
                >
                  {v.size}
                  {out && <span className="sr-only"> (habis)</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-3 flex items-center gap-2 text-sm text-muted" aria-live="polite">
            <span
              aria-hidden
              className={`inline-block size-1.5 rounded-full ${
                stockState === "out" ? "bg-stone" : stockState === "low" ? "bg-clay" : stockState === "ok" ? "bg-deep" : "bg-line"
              }`}
            />
            {soldOut ? "Habis — warna ini sedang tidak tersedia." : variant ? (variant.stock <= 3 ? `Tersisa ${variant.stock} item` : "Stok tersedia") : "Pilih ukuran untuk melihat stok."}
          </p>
          {needSize && <p role="alert" className="slide-down mt-1 text-sm font-medium text-ink">Silakan pilih ukuran terlebih dahulu.</p>}
        </fieldset>

        <div className="mt-6 flex flex-wrap items-stretch gap-3">
          <div className="inline-flex items-center rounded-lg border border-line bg-paper" role="group" aria-label="Jumlah">
            <button type="button" aria-label="Kurangi jumlah" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center transition-colors duration-200 hover:bg-sand-soft active:bg-sand"><MinusIcon width={16} /></button>
            <span className="price w-8 text-center text-sm" aria-live="polite">{qty}</span>
            <button type="button" aria-label="Tambah jumlah" onClick={() => setQty((q) => Math.min(variant?.stock ?? 10, q + 1))} className="grid size-12 place-items-center transition-colors duration-200 hover:bg-sand-soft active:bg-sand"><PlusIcon width={16} /></button>
          </div>
          <button type="button" onClick={addToCart} disabled={soldOut} className="btn-primary flex-1">
            {soldOut ? "Habis" : "Tambah ke keranjang"}
          </button>
        </div>

        {added && (
          <p role="status" className="slide-down mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-sage bg-sage/25 px-4 py-3 text-sm">
            <CheckIcon width={18} className="pop text-deep" /> Ditambahkan ke keranjang.
            <Link href="/cart" className="link ml-auto inline-flex items-center gap-1">Lihat keranjang <ArrowIcon width={14} height={14} /></Link>
          </p>
        )}

        {material && (
          <div className="mt-10 border-t border-line pt-6">
            <h2 className="caps text-muted">Bahan &amp; perawatan</h2>
            <p className="mt-3 text-[15px] leading-relaxed">{material}</p>
          </div>
        )}

        {stories.length > 0 && (
          <div className="mt-6 border-t border-line pt-6">
            <h2 className="caps text-muted">Kisah di balik koleksi ini</h2>
            <ul className="mt-3 space-y-2">
              {stories.map((s) => (
                <li key={s.slug}>
                  <Link href={`/kisah/${s.slug}`} className="group inline-flex items-baseline gap-2 font-serif text-xl leading-snug transition-colors duration-200 hover:text-deep">
                    <span className="link-draw">{s.title}</span>
                    <ArrowIcon width={14} height={14} className="shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
