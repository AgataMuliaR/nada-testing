import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { logout } from "@/actions/auth";
import { ORDER_LABEL } from "@/lib/constants";
import { formatDate, formatRupiah } from "@/lib/format";

export const metadata: Metadata = { title: "Akun saya", robots: { index: false } };

export default async function AccountPage() {
  const user = await requireUser("/akun");
  const orders = await db.order.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="wrap page-top">
      <header className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <div>
          <p className="caps enter enter-1 text-deep">Akun</p>
          <h1 className="h-page enter enter-2 mt-3">Halo, {user.name.split(" ")[0]}</h1>
          <p className="enter enter-3 mt-3 text-muted">{user.email}</p>
        </div>
        <form action={logout}><button className="btn-outline">Keluar</button></form>
      </header>

      <h2 className="mt-12 text-[2rem] leading-tight">Riwayat pesanan</h2>
      {orders.length === 0 ? (
        <div className="panel mt-6 px-6 py-14 text-center">
          <p className="font-serif text-[1.75rem] leading-tight">Belum ada pesanan.</p>
          <Link href="/shop" className="btn-primary mt-7">Mulai belanja</Link>
        </div>
      ) : (
        <ul className="mt-6 border-t border-line">
          {orders.map((o) => (
            <li key={o.id} className="border-b border-line">
              <Link href={`/akun/pesanan/${o.code}`} className="group -mx-3 flex flex-wrap items-center justify-between gap-3 rounded-[2px] px-3 py-5 transition-colors duration-200 hover:bg-sand-soft">
                <span>
                  <span className="block font-serif text-xl leading-tight transition-colors duration-200 group-hover:text-deep">{o.code}</span>
                  <span className="mt-0.5 block text-sm text-muted">{formatDate(o.createdAt)} · {o.items.reduce((n, i) => n + i.qty, 0)} item</span>
                </span>
                <span className="flex items-center gap-4">
                  <span className="tag">{ORDER_LABEL[o.status]}</span>
                  <span className="price text-sm font-medium">{formatRupiah(o.total)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
