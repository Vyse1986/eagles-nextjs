import Image from "next/image";
import Link from "next/link";
import banner from "@/assets/brand/lets-fly-banner.jpg";
import { Container } from "@/components/Container";
import { NewsCard } from "@/components/NewsCard";
import { PlayerCard } from "@/components/PlayerCard";
import { ScheduleStrip } from "@/components/ScheduleStrip";
import { SectionHeading } from "@/components/SectionHeading";
import { articles } from "@/data/news";
import { featuredPlayers } from "@/data/players";
import { regularSeason, SEASON } from "@/data/schedule";
import { formatLongDate } from "@/lib/format";

export default function HomePage() {
  const [lead, ...rest] = articles;

  return (
    <>
      <ScheduleStrip games={regularSeason} />

      {/* Hero: lead story with headline list, modeled on NFL team homepages */}
      <section className="bg-midnight-deep">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-3">
          <Link
            href={`/news/${lead.slug}/`}
            className="group relative block min-h-[460px] overflow-hidden lg:col-span-2 lg:min-h-[520px]"
          >
            <Image
              src={lead.image}
              alt={lead.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 66vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-deep via-midnight-deep/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <span className="inline-block bg-kelly px-2 py-0.5 font-display text-sm font-bold tracking-widest text-ink uppercase">
                {lead.category}
              </span>
              <h1 className="mt-3 max-w-2xl text-3xl leading-none text-white sm:text-6xl">{lead.title}</h1>
              <p className="mt-3 hidden max-w-xl text-white/80 sm:block">{lead.body[0].slice(0, 160)}…</p>
            </div>
          </Link>
          <div className="bg-midnight text-white">
            <h2 className="border-b border-white/10 px-6 py-4 text-xl tracking-widest text-kelly">Top Headlines</h2>
            <ol>
              {rest.map((a) => (
                <li key={a.slug} className="border-b border-white/10">
                  <Link href={`/news/${a.slug}/`} className="flex gap-4 px-6 py-4 hover:bg-white/5">
                    <Image src={a.image} alt="" className="size-20 shrink-0 object-cover" sizes="80px" />
                    <div>
                      <p className="font-display text-lg leading-tight font-semibold uppercase">{a.title}</p>
                      <time dateTime={a.date} className="text-xs text-silver">
                        {formatLongDate(a.date)}
                      </time>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>
            <Link
              href="/news/"
              className="block px-6 py-4 font-display font-semibold tracking-widest text-kelly uppercase hover:text-white"
            >
              All news →
            </Link>
          </div>
        </div>
      </section>

      <Container className="py-14">
        <SectionHeading title="Latest News" href="/news/" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((a) => (
            <NewsCard key={a.slug} article={a} />
          ))}
        </div>
      </Container>

      <section className="relative overflow-hidden bg-midnight-deep">
        <Image src={banner} alt="Let's Fly" className="h-auto w-full" sizes="100vw" />
      </section>

      <Container className="py-14">
        <SectionHeading title="Player Spotlights" href="/roster/" linkLabel="Full roster" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPlayers.map((p) => (
            <PlayerCard key={p.slug} player={p} />
          ))}
        </div>
      </Container>

      <Container className="grid gap-10 pb-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SectionHeading title="Team History" />
          <div className="space-y-4 text-zinc-700">
            <p>
              The Philadelphia Eagles are a professional American football team based in Philadelphia, Pennsylvania. The
              Eagles compete in the National Football League (NFL) as a member club of the National Football Conference
              (NFC) East division, and play their home games at Lincoln Financial Field. On February 4, 2018, the Eagles
              won Super Bowl LII, defeating the New England Patriots 41-33 for the franchise&apos;s first Lombardi
              Trophy.
            </p>
            <p>
              The 2020 season did not go according to plan. The team finished with a 4-11-1 record, and the coaching
              staff was replaced shortly after the regular season concluded. The Eagles hired Nick Sirianni as head
              coach for the {SEASON} season and drafted DeVonta Smith (WR, Alabama) 10th overall in the {SEASON} NFL
              Draft, hoping to rebound with a young, hungry roster.
            </p>
          </div>
        </div>
        <aside className="self-start rounded-sm bg-midnight p-6 text-white">
          <h2 className="text-2xl">By the Numbers</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            {[
              ["1933", "Founded"],
              ["4", "NFL titles (1948, '49, '60 & SB LII)"],
              ["NFC East", "Division"],
              ["The Linc", "Home stadium"],
            ].map(([value, label]) => (
              <div key={label} className="border-l-2 border-kelly pl-3">
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-3xl font-bold uppercase">{value}</dd>
                <dd className="text-xs text-silver">{label}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Container>
    </>
  );
}
