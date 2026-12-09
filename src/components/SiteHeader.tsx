"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import logo from "@/assets/brand/eagles-head.png";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/format";
import { Container } from "./Container";

export function isActive(pathname: string, href: string): boolean {
  const normalize = (p: string) => (p.endsWith("/") ? p : `${p}/`);
  const path = normalize(pathname);
  // Player pages live under /players but belong to the Roster section.
  if (href === "/roster/" && path.startsWith("/players/")) return true;
  return path.startsWith(normalize(href));
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 shadow-lg">
      <div className="bg-ink text-xs text-silver">
        <Container className="flex h-8 items-center justify-between">
          <span className="font-display tracking-widest uppercase">{site.tagline}</span>
          <a
            href={site.officialUrl}
            className="hidden font-display tracking-widest uppercase hover:text-white sm:inline"
            target="_blank"
            rel="noreferrer"
          >
            Official team site ↗
          </a>
        </Container>
      </div>
      <nav aria-label="Main" className="border-b-4 border-kelly bg-midnight">
        <Container className="flex h-16 items-center gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name} home`}>
            <Image src={logo} alt="" className="h-10 w-auto" priority />
            <span className="font-display text-2xl font-extrabold tracking-wider text-white uppercase">
              {site.name}
            </span>
          </Link>

          <ul className="ml-auto hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative px-3 py-5 font-display text-lg font-semibold tracking-wider text-white/85 uppercase transition-colors hover:text-white",
                      "after:absolute after:inset-x-3 after:bottom-3 after:h-0.5 after:origin-left after:scale-x-0 after:bg-kelly after:transition-transform hover:after:scale-x-100",
                      active && "text-white after:scale-x-100",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="ml-auto inline-flex size-10 items-center justify-center rounded text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </Container>

        {open && (
          <ul id="mobile-nav" className="border-t border-white/10 bg-midnight-dark lg:hidden">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block border-l-4 px-6 py-3 font-display text-lg font-semibold tracking-wider text-white uppercase",
                      active ? "border-kelly bg-white/5" : "border-transparent hover:bg-white/5",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </header>
  );
}
