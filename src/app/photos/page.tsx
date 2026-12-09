import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { PhotoGallery } from "@/components/PhotoGallery";
import { photos } from "@/data/media";

export const metadata: Metadata = { title: "Photos" };

export default function PhotosPage() {
  return (
    <>
      <PageHeader eyebrow="Media" title="Photos">
        Training camp and joint practice photos. Select a photo to view it full size, then use the arrow keys to browse.
      </PageHeader>
      <Container className="py-12">
        <PhotoGallery photos={photos} />
      </Container>
    </>
  );
}
