import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/types";
import { formatLongDate } from "@/lib/format";

export function NewsCard({ article }: { article: Article }) {
  return (
    <article className="group overflow-hidden rounded-sm bg-white shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link href={`/news/${article.slug}/`} className="block">
        <div className="relative aspect-video overflow-hidden bg-midnight">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
        <div className="p-5">
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-midnight uppercase">
            {article.category}
          </p>
          <h3 className="mt-1 text-xl leading-tight group-hover:text-midnight">{article.title}</h3>
          <time dateTime={article.date} className="mt-3 block text-xs text-zinc-500">
            {formatLongDate(article.date)}
          </time>
        </div>
      </Link>
    </article>
  );
}
