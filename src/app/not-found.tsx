import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="font-display text-8xl font-extrabold text-midnight">404</p>
      <h1 className="mt-2 text-4xl">Incomplete pass</h1>
      <p className="mt-3 text-zinc-600">That page fell incomplete. Let&apos;s get you back in the huddle.</p>
      <Link
        href="/"
        className="mt-8 inline-block rounded-sm bg-midnight px-6 py-3 font-display text-lg font-semibold tracking-widest text-white uppercase hover:bg-midnight-dark"
      >
        Back to home
      </Link>
    </Container>
  );
}
