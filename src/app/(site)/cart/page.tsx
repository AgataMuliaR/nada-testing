import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Keranjang", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="wrap page-top">
      <h1 className="h-page enter enter-1">Keranjang</h1>
      <CartView />
    </div>
  );
}
