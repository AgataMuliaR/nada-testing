"use client";

import Link from "next/link";
import { useActionState } from "react";
import { placeOrder } from "@/actions/shop";
import { useCart } from "./CartProvider";
import { useCartLines } from "./useCartLines";
import { FormMessage, SubmitButton } from "./ui";
import { formatRupiah } from "@/lib/format";

type Props = { defaultName: string; shippingFee: number; freeShippingMin: number };

export function CheckoutForm({ defaultName, shippingFee, freeShippingMin }: Props) {
  const [state, action] = useActionState(placeOrder, undefined);
  const { items } = useCart();
  const { lines, loading, subtotal, blocked } = useCartLines();

  if (loading) return <p className="mt-10 animate-pulse text-muted" role="status">Memuat…</p>;
  if (lines.length === 0) {
    return (
      <div className="panel mt-10 px-6 py-16 text-center md:py-20">
        <p className="font-serif text-[2rem] leading-tight">Tidak ada yang bisa di-checkout.</p>
        <Link href="/shop" className="btn-primary mt-8">Kembali belanja</Link>
      </div>
    );
  }

  const shipping = freeShippingMin > 0 && subtotal >= freeShippingMin ? 0 : shippingFee;

  return (
    <form action={action} className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12 lg:gap-8">
      <input type="hidden" name="items" value={JSON.stringify(items)} />

      <fieldset className="space-y-5 lg:col-span-7">
        <legend className="mb-6 font-serif text-[1.75rem] leading-tight">Alamat pengiriman</legend>
        <div>
          <label htmlFor="recipient" className="field-label">Nama penerima</label>
          <input id="recipient" name="recipient" defaultValue={state?.values?.recipient ?? defaultName} required autoComplete="name" className="input" />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">Nomor telepon / WhatsApp</label>
          <input id="phone" name="phone" type="tel" defaultValue={state?.values?.phone} required autoComplete="tel" inputMode="tel" placeholder="08123456789" className="input" />
        </div>
        <div>
          <label htmlFor="address" className="field-label">Alamat lengkap</label>
          <textarea id="address" name="address" defaultValue={state?.values?.address} required rows={3} autoComplete="street-address" placeholder="Nama jalan, nomor rumah, RT/RW, kecamatan" className="input" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="city" className="field-label">Kota / kabupaten</label>
            <input id="city" name="city" defaultValue={state?.values?.city} required autoComplete="address-level2" className="input" />
          </div>
          <div>
            <label htmlFor="postalCode" className="field-label">Kode pos</label>
            <input id="postalCode" name="postalCode" defaultValue={state?.values?.postalCode} required inputMode="numeric" pattern="[0-9]{5}" maxLength={5} autoComplete="postal-code" className="input" />
          </div>
        </div>
      </fieldset>

      <aside className="panel h-fit p-6 sm:p-8 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4 xl:col-start-9">
        <h2 className="text-[1.75rem] leading-tight">Ringkasan pesanan</h2>
        <ul className="mt-5 divide-y divide-line border-y border-line">
          {lines.map((l) => (
            <li key={l.variantId} className="flex gap-4 py-4">
              <div className="aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-[2px] bg-ivory">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {l.image && <img src={l.image} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-serif text-lg leading-tight">{l.name}</p>
                <p className="mt-0.5 text-muted">{l.colorName} · {l.size} · ×{l.qty}</p>
              </div>
              <p className="price text-sm">{formatRupiah(l.price * l.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-5 space-y-3 text-[15px]">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd className="price">{formatRupiah(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Ongkos kirim</dt><dd className="price">{shipping === 0 ? "Gratis" : formatRupiah(shipping)}</dd></div>
          <div className="flex items-baseline justify-between border-t border-line pt-4"><dt className="font-medium">Total</dt><dd className="price font-serif text-[1.75rem] leading-none">{formatRupiah(subtotal + shipping)}</dd></div>
        </dl>
        <div className="mt-6 space-y-3">
          <FormMessage state={state} />
          {blocked && <p role="alert" className="text-sm">Ada item yang stoknya habis. <Link href="/cart" className="link">Perbarui keranjang</Link>.</p>}
          <SubmitButton className="btn-primary w-full" pendingText="Membuat pesanan…">Buat pesanan</SubmitButton>
          <p className="text-xs text-muted">Ongkos kirim memakai tarif tetap. Pembayaran dilakukan setelah pesanan dibuat.</p>
        </div>
      </aside>
    </form>
  );
}
