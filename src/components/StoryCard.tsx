import Link from "next/link";
import { formatDate } from "@/lib/format";

export type StoryCardData = {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  publishedAt: Date | null;
};

export function StoryCard({ s }: { s: StoryCardData }) {
  return (
    <article className="group">
      <Link href={`/kisah/${s.slug}`} className="photo-frame photo-zoom aspect-[3/2] transition-transform duration-300 ease-[var(--ease-calm)] hover:-translate-y-0.5" tabIndex={-1} aria-hidden>
        {s.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={s.cover}
            alt=""
            loading="lazy"
            width={1200}
            height={800}
            className="h-full w-full object-cover"
          />
        )}
      </Link>
      <p className="eyebrow mt-5">{formatDate(s.publishedAt)}</p>
      <h3 className="mt-2 font-serif text-[1.625rem] leading-snug text-plum">
        <Link href={`/kisah/${s.slug}`} className="link-draw transition-colors duration-200 hover:text-deep-dark">{s.title}</Link>
      </h3>
      <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-muted">{s.excerpt}</p>
    </article>
  );
}
