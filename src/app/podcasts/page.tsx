import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { podcasts } from "@/data/media";

export const metadata: Metadata = { title: "Podcasts" };

export default function PodcastsPage() {
  return (
    <>
      <PageHeader eyebrow="Media" title="Podcasts">
        Film study and draft talk from the Eagles podcast network, via Apple Podcasts.
      </PageHeader>
      <Container className="space-y-12 py-12">
        {podcasts.map((show) => (
          <section key={show.show}>
            <SectionHeading title={show.show} />
            <div className="grid gap-6 lg:grid-cols-2">
              {show.episodes.map((ep) => (
                <iframe
                  key={ep.embedUrl}
                  src={ep.embedUrl}
                  title={`${show.show}: ${ep.title}`}
                  loading="lazy"
                  height={175}
                  allow="autoplay *; encrypted-media *; fullscreen *"
                  sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
                  className="w-full overflow-hidden rounded-xl bg-transparent"
                />
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
