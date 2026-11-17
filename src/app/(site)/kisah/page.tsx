import type { Metadata } from "next";
import { db } from "@/lib/db";
import { publishedStoryWhere } from "@/lib/catalog";
import { StoryCard } from "@/components/StoryCard";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Kisah",
  description: "Cerita dan latar belakang di balik setiap koleksi abaya NADA.",
};

export default async function StoriesPage() {
  const stories = await db.story.findMany({ where: publishedStoryWhere(), orderBy: { publishedAt: "desc" } });
  return (
    <div className="wrap page-top">
      <header className="grid gap-6 border-b border-line pb-10 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-7">
          <p className="eyebrow enter enter-1">Kisah</p>
          <h1 className="h-page enter enter-2 mt-4">Cerita di balik <span className="accent">setiap helai</span></h1>
        </div>
        <p className="lede enter enter-3 md:col-span-5 md:pb-1">Tentang bahan, warna, dan alasan di balik setiap koleksi NADA.</p>
      </header>
      {stories.length === 0 ? (
        <p className="mt-16 text-center text-muted">Kisah pertama kami segera terbit.</p>
      ) : (
        <Reveal stagger className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {stories.map((s) => <StoryCard key={s.id} s={s} />)}
        </Reveal>
      )}
    </div>
  );
}
