import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Get in touch" title="Contact Us">
        Questions, comments or hot takes? Send us a note.
      </PageHeader>
      <Container className="max-w-3xl py-12">
        <ContactForm />
      </Container>
    </>
  );
}
