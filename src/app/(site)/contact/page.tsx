import type { Metadata } from "next";
import { getSettings } from "@/lib/settings";
import { ContactForm } from "@/components/ContactForm";
import { SocialIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Hubungi NADA untuk pertanyaan seputar ukuran, bahan, dan pesanan.",
};

export default async function ContactPage() {
  const s = await getSettings();
  const wa = s.whatsapp ? `https://wa.me/${s.whatsapp}?text=${encodeURIComponent("Halo NADA, saya ingin bertanya…")}` : "";
  return (
    <div className="wrap page-top">
      <header className="max-w-2xl">
        <p className="eyebrow enter enter-1">Contact</p>
        <h1 className="h-page enter enter-2 mt-4">Ada yang ingin <span className="accent">ditanyakan?</span></h1>
        <p className="lede enter enter-3 mt-5">Tulis pesan, atau sapa kami langsung lewat WhatsApp. Kami membalas pada jam layanan.</p>
      </header>

      <div className="mt-12 grid gap-12 border-t border-line pt-12 md:mt-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <h2 className="mb-8 text-[2rem] leading-tight">Kirim pesan</h2>
          <ContactForm />
        </div>

        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          {wa && (
            <div className="panel p-6">
              <p className="font-serif text-2xl leading-snug">Lebih cepat lewat chat?</p>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full">
                <SocialIcon platform="whatsapp" width={18} height={18} /> Chat lewat WhatsApp
              </a>
            </div>
          )}
          <dl className="divide-y divide-line border-y border-line text-[15px]">
            {s.address && (<div className="py-5"><dt className="caps text-muted">Alamat</dt><dd className="mt-2">{s.address}</dd></div>)}
            {s.hours && (<div className="py-5"><dt className="caps text-muted">Jam layanan</dt><dd className="mt-2">{s.hours}</dd></div>)}
            {s.contactEmail && (<div className="py-5"><dt className="caps text-muted">Email</dt><dd className="mt-2"><a className="link break-all" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></dd></div>)}
            {s.contactPhone && (<div className="py-5"><dt className="caps text-muted">Telepon</dt><dd className="price mt-2">{s.contactPhone}</dd></div>)}
          </dl>
          {s.socials.length > 0 && (
            <div>
              <p className="caps mb-4 text-muted">Media sosial</p>
              <ul className="flex flex-wrap gap-2">
                {s.socials.map((so) => (
                  <li key={so.url + so.handle}>
                    <a href={so.url} target="_blank" rel="noopener noreferrer" aria-label={`${so.platform} ${so.handle}`} className="grid size-11 place-items-center rounded-full border border-line text-deep transition-colors duration-200 hover:border-deep hover:bg-deep hover:text-white">
                      <SocialIcon platform={so.platform} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
