"use client";

import Link from "next/link";
import { BagIcon } from "./Icons";
import { useCart } from "./CartProvider";

export function CartLink() {
  const { count, ready } = useCart();
  return (
    <Link
      href="/cart"
      aria-label={`Keranjang${ready && count ? `, ${count} item` : ""}`}
      className="icon-btn"
    >
      <BagIcon />
      {ready && count > 0 && (
        // key={count}: animasi "pop" diputar ulang setiap jumlah berubah
        <span
          key={count}
          className="pop absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-deep px-1 text-[10px] font-medium leading-[18px] text-white"
        >
          {count}
        </span>
      )}
    </Link>
  );
}
