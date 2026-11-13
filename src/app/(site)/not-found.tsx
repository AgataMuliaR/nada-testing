import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap max-w-xl py-24 text-center md:py-32">
      <p className="caps enter enter-1 text-deep">404</p>
      <h1 className="h-page enter enter-2 mt-4">Halaman tidak ditemukan</h1>
      <p className="lede enter enter-3 mt-5">Tautan yang kamu buka mungkin sudah berubah atau produknya tidak lagi dijual.</p>
      <div className="enter enter-4 mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Ke Beranda</Link>
        <Link href="/shop" className="btn-outline">Lihat koleksi</Link>
      </div>
    </div>
  );
}
