import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { LiteYouTube } from "@/components/LiteYouTube";
import { PageHeader } from "@/components/PageHeader";
import { videos } from "@/data/media";

export const metadata: Metadata = { title: "Videos" };

export default function VideosPage() {
  return (
    <>
      <PageHeader eyebrow="Media" title="Videos">
        Highlights, mic&apos;d up moments and film breakdowns.
      </PageHeader>
      <Container className="grid gap-8 py-12 md:grid-cols-2">
        {videos.map((v, i) => (
          <article key={v.youtubeId} className={i === 0 ? "md:col-span-2" : undefined}>
            <div className="overflow-hidden rounded-sm shadow-lg">
              <LiteYouTube id={v.youtubeId} title={v.title} />
            </div>
            <h2 className="mt-3 text-2xl">{v.title}</h2>
          </article>
        ))}
      </Container>
    </>
  );
}
