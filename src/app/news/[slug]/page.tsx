import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { NewsCard } from "@/components/NewsCard";
import { articles, getArticle } from "@/data/news";
import { formatLongDate } from "@/lib/format";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return article ? { title: article.title, description: article.body[0] } : {};
}

export default async function ArticlePage({ params }: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const more = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <div className="bg-midnight-deep text-white">
        <Container className="max-w-4xl pt-10 pb-16">
          <Link href="/news/" className="font-display text-sm tracking-widest text-kelly uppercase hover:text-white">
            ← News
          </Link>
          <p className="mt-4 font-display text-sm font-semibold tracking-[0.3em] text-silver uppercase">
            {article.category}
          </p>
          <h1 className="mt-1 text-4xl leading-none sm:text-6xl">{article.title}</h1>
          <time dateTime={article.date} className="mt-4 block text-sm text-silver">
            {formatLongDate(article.date)}
          </time>
        </Container>
      </div>
      <Container className="max-w-4xl">
        <Image
          src={article.image}
          alt={article.imageAlt}
          priority
          className="-mt-8 w-full rounded-sm shadow-xl"
          sizes="(min-width: 896px) 896px, 100vw"
        />
        <article className="mt-8 space-y-5 text-lg leading-relaxed text-zinc-800">
          {article.body.map((para) => (
            <p key={para.slice(0, 24)}>{para}</p>
          ))}
        </article>
      </Container>
      <Container className="mt-16">
        <h2 className="mb-6 text-3xl">More News</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((a) => (
            <NewsCard key={a.slug} article={a} />
          ))}
        </div>
      </Container>
    </>
  );
}
