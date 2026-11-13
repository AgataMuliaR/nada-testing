import type { Metadata } from "next";
import Link from "next/link";
import { ForgotForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Lupa kata sandi", robots: { index: false } };

export default function ForgotPage() {
  return (
    <div className="wrap max-w-[30rem] page-top">
      <h1 className="h-page enter enter-1">Lupa kata sandi</h1>
      <p className="lede enter enter-2 mt-4">Masukkan email akunmu. Kami kirimkan tautan untuk mengatur ulang kata sandi.</p>
      <div className="card mt-8 p-6 sm:p-8"><ForgotForm /></div>
      <p className="mt-6 text-sm"><Link href="/masuk" className="link">← Kembali ke halaman masuk</Link></p>
    </div>
  );
}
