import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";

export const metadata: Metadata = {
  title: { default: "Panel Admin", template: "%s — Admin NADA" },
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

// Panel admin sengaja memakai tampilan lama yang tenang (bukan brand NĀDĀ di situs pembeli):
// font & warna lama hanya berlaku di dalam .admin-theme (lihat globals.css).
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});
const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className={`admin-theme ${serif.variable} ${sans.variable}`}>{children}</div>;
}
