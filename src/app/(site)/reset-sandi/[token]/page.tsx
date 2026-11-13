import type { Metadata } from "next";
import { ResetForm } from "@/components/AuthForms";

export const metadata: Metadata = { title: "Atur ulang kata sandi", robots: { index: false } };

export default async function ResetPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return (
    <div className="wrap max-w-[30rem] page-top">
      <h1 className="h-page enter enter-1">Kata sandi baru</h1>
      <div className="card mt-8 p-6 sm:p-8"><ResetForm token={token} /></div>
    </div>
  );
}
