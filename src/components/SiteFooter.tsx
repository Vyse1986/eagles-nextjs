import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/eagles-head.png";
import { featuredPlayers } from "@/data/players";
import { navLinks, site } from "@/data/site";
import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-midnight-deep text-silver">
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Image src={logo} alt="" className="h-10 w-auto" />
            <span className="font-display text-2xl font-extrabold tracking-wider text-white uppercase">
              {site.name}
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm">
            A fan-made portfolio project. Not affiliated with, endorsed by, or sponsored by the Philadelphia Eagles or
            the NFL. Team names and logos belong to their respective owners.
          </p>
        </div>
        <div>
          <h2 className="text-lg text-white">Explore</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-lg text-white">Player Spotlights</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {featuredPlayers.map((p) => (
              <li key={p.slug}>
                <Link href={`/players/${p.slug}/`} className="hover:text-white">
                  {p.position} · {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="py-4 text-xs">
          © {new Date().getFullYear()} {site.author}. Originally built in 2021 with HTML &amp; CSS; rebuilt with
          Next.js, TypeScript and Tailwind CSS.
        </Container>
      </div>
    </footer>
  );
}
