"use client";

import { useState } from "react";
import Link from "next/link";
import { formatRupiah } from "@/lib/format";
import type { CardProduct } from "@/lib/catalog";

export function ProductCard({ p, priority = false }: { p: CardProduct; priority?: boolean }) {
  const [idx, setIdx] = useState(0);
  // Pratinjau tampilan saja: foto warna yang sedang disorot (hover/fokus) pada swatch.
  const [preview, setPreview] = useState<number | null>(null);
  const c = p.colors[idx];
  const shown = p.colors[preview ?? idx] ?? c;
  // Warna terpilih ikut terbawa ke halaman detail lewat parameter ?warna=
  const href = `/shop/${p.slug}${c ? `?warna=${c.id}` : ""}`;

  return (
    <article className="group">
      <Link
        href={href}
        className="photo-frame photo-zoom aspect-[3/4] transition-transform duration-300 ease-[var(--ease-calm)] hover:-translate-y-0.5"
        aria-label={`${p.name}, warna ${c?.name ?? ""}`}
      >
        {shown?.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={shown.id}
            src={shown.image}
            alt={`${p.name} warna ${shown.name}`}
            width={600}
            height={800}
            loading={priority ? "eager" : "lazy"}
            className={`fade-in h-full w-full object-cover ${p.soldOut ? "opacity-70" : ""}`}
          />
        )}
        {(p.soldOut || p.isNew) && (
          <span className="absolute left-3 top-3">
            <span className={p.soldOut ? "badge bg-plum text-sunshine" : "badge"}>{p.soldOut ? "Habis" : "Baru"}</span>
          </span>
        )}
        <span
          aria-hidden
          className="caps pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-2 rounded-full bg-plum/95 py-2.5 text-center text-sunshine opacity-0 transition-all duration-300 ease-[var(--ease-calm)] group-hover:translate-y-0 group-hover:opacity-100 lg:block"
        >
          Lihat detail
        </span>
      </Link>

      <div className="mt-4">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
          <h3 className="font-serif text-[1.375rem] leading-tight text-plum">
            <Link href={href} className="link-draw transition-colors duration-200 hover:text-deep-dark">{p.name}</Link>
          </h3>
          <p className="price shrink-0 text-sm text-ink">{formatRupiah(p.price)}</p>
        </div>

        {p.colors.length > 0 && (
          <div
            className="-ml-1.5 mt-1.5 flex flex-wrap items-center"
            role="group"
            aria-label={`Pilih warna ${p.name}`}
            onMouseLeave={() => setPreview(null)}
          >
            {p.colors.map((col, i) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setIdx(i)}
                onMouseEnter={() => setPreview(i)}
                onFocus={() => setPreview(i)}
                onBlur={() => setPreview(null)}
                aria-label={`Warna ${col.name}${col.soldOut ? " (habis)" : ""}`}
                aria-pressed={i === idx}
                title={col.name}
                className="group/sw grid size-8 place-items-center rounded-full"
              >
                <span
                  className={`block size-[18px] rounded-full border border-black/10 transition-[transform,box-shadow] duration-200 ease-[var(--ease-calm)] group-hover/sw:scale-110 ${
                    i === idx ? "shadow-[0_0_0_2px_var(--color-ivory),0_0_0_3px_var(--color-deep)]" : ""
                  } ${col.soldOut ? "opacity-40" : ""}`}
                  style={{ backgroundColor: col.hex }}
                />
              </button>
            ))}
            <span className="ml-1 text-xs text-muted" aria-live="polite">{c?.name}</span>
          </div>
        )}
      </div>
    </article>
  );
}
