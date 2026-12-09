import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { NewsCard } from "@/components/NewsCard";
import { PageHeader } from "@/components/PageHeader";
import { articles } from "@/data/news";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <>
      <PageHeader eyebrow="Latest" title="News">
        Transactions, training camp updates and more.
      </PageHeader>
      <Container className="grid gap-6 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <NewsCard key={a.slug} article={a} />
        ))}
      </Container>
    </>
  );
}
