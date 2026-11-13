# NADA — E-Commerce Abaya (MVP)

Web e-commerce abaya minimalis yang memadukan katalog belanja dengan cerita di balik setiap koleksi.
Dibangun mengikuti *PRD NADA — E-Commerce Abaya (MVP)*: Next.js 15 (App Router) · React 19 · Tailwind CSS 4 · Prisma · Node.js.

## Menjalankan

```bash
npm install
npm run setup     # membuat database + data contoh (admin, produk, kisah, pesanan contoh)
npm run dev       # http://localhost:3000
```

Produksi: `npm run build && npm start`.

| Peran | Alamat | Akun contoh |
| --- | --- | --- |
| Pembeli | `/masuk` | `pembeli@nada.id` / `pembeli123` |
| Admin | `/admin/login` | `admin@nada.id` / `Admin#12345` |

> **Ganti sandi admin dan `AUTH_SECRET` (di `.env`) sebelum dipublikasikan.** `npm run db:seed` menolak berjalan bila database sudah berisi data; `-- --force` menghapus semuanya.

## Fitur F1–F9

| ID | Fitur | Lokasi |
| --- | --- | --- |
| F1 | Register, login, lupa sandi, akun admin terpisah (`/admin/login`) | `src/actions/auth.ts` |
| F2 | Beranda: hero, produk terpilih (ditandai admin), kisah terbaru, media sosial, ajakan | `src/app/(site)/page.tsx` |
| F3 | Kisah: daftar + detail `/kisah/[slug]`, tautan ke produk terkait | `src/app/(site)/kisah` |
| F4 | Contact: formulir (validasi, honeypot, batas per IP), WhatsApp, alamat, jam | `src/app/(site)/contact` |
| F5 | Shop: swatch warna mengganti foto, detail per warna/ukuran, stok per varian, keranjang, checkout, status pesanan | `src/app/(site)/shop`, `cart`, `checkout`, `akun` |
| F6 | 3 kisah terbit terbaru tampil otomatis di Beranda | halaman Beranda |
| F7 | Search: saran saat mengetik + halaman hasil (Produk / Kisah) | `SearchBar.tsx`, `/search` |
| F8 | Info media sosial (Beranda + footer), diatur admin | `SiteSettings` |
| F9 | CMS admin: ringkasan, produk, varian warna + foto, kisah (editor teks), pesanan, pesan, pengaturan | `src/app/admin` |

## Keputusan terbuka di PRD — yang dipilih

- **Ukuran**: S, M, L (ubah di `src/lib/constants.ts`).
- **Checkout wajib login**: ya.
- **Pembayaran**: Midtrans Snap bila `MIDTRANS_SERVER_KEY` diisi (webhook: `POST /api/payment/notification`); bila kosong, otomatis **transfer manual + konfirmasi WhatsApp**, dan admin menandai "Dibayar".
- **Ongkos kirim**: tarif tetap (opsional gratis ongkir di atas nominal tertentu), diatur di Pengaturan situs. Belum memakai API kurir.
- **Nama menu**: "Kisah" (usulan PRD).
- Domain & hosting: belum ditentukan.

## Penyimpangan dari PRD yang perlu Anda ketahui

1. **Database default SQLite, bukan PostgreSQL** — agar langsung jalan tanpa instalasi. Untuk PostgreSQL: ubah `provider = "postgresql"` di `prisma/schema.prisma`, isi `DATABASE_URL`, jalankan `npx prisma db push`, dan tambahkan `mode: "insensitive"` pada pencarian di `src/lib/catalog.ts` (di SQLite sudah tidak peka huruf besar-kecil). Full-text search PostgreSQL belum dipakai; pencarian memakai `contains`.
2. **Foto disimpan di disk lokal (`data/uploads`), bukan Cloudinary.** Gambar tetap divalidasi dari isinya, diperkecil (maks. 1600 px) dan diubah ke WebP. Di hosting serverless/ephemeral, ganti `saveImage` di `src/lib/images.ts` dengan Cloudinary/S3.
3. **Model data**: foto dan stok dipisah supaya tidak dobel — `ProductColor` (nama, kode warna, foto) → `ProductVariant` (ukuran, stok). Foto tetap per warna sesuai tujuan PRD.
4. **Lupa kata sandi** mengirim email lewat SMTP bila `SMTP_*` diisi; bila kosong, tautan dicetak di **konsol server** (mode pengembangan).
5. **Gambar contoh** adalah ilustrasi SVG buatan skrip seed. Ganti dengan foto asli lewat CMS (rasio 3:4, latar netral).

## Keamanan yang sudah diterapkan

Kata sandi di-hash (bcrypt) · sesi JWT di cookie `httpOnly` · peran admin dicek di middleware **dan** di setiap halaman/action/API · batas percobaan login (5 per 15 menit) · respons lupa-sandi tidak membocorkan email terdaftar · stok dikurangi atomik di dalam transaksi (diuji dua pembelian bersamaan pada stok terakhir) · HTML kisah disanitasi di server · unggahan divalidasi dari byte, dibatasi 8 MB, rute berkas dilindungi dari path traversal · parameter `?next=` hanya menerima jalur internal · webhook Midtrans memverifikasi signature.

## Hal yang belum ada (catatan jujur)

- Pesanan "Menunggu pembayaran" **tidak kedaluwarsa otomatis** (stok baru kembali bila pembeli/admin membatalkan atau Midtrans mengirim `expire`).
- Pembatas login berada di memori satu server; untuk beberapa instance gunakan Redis.
- Cadangan database berkala, HTTPS, dan sitemap di Search Console diurus saat deploy.
- Audit kontras: Stone `#8C8C82` hanya ±3:1 di atas Ivory, jadi hanya dipakai untuk garis/placeholder; teks sekunder memakai `#5E5E55` (≥ 4,5:1). Lighthouse belum dijalankan.

## Struktur

```
prisma/            skema + seed
src/app/(site)/    halaman pembeli      src/app/admin/   panel admin
src/app/api/       search, cart, upload, webhook pembayaran
src/actions/       server actions (auth, shop, admin)
src/lib/           db, auth, katalog, pengaturan, gambar, Midtrans
data/uploads/      foto (diabaikan git)
```
