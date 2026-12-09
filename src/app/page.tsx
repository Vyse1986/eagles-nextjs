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
import { HEAD_COACH, regularSeason, SEASON } from "@/data/schedule";
import { getTeam } from "@/data/teams";
import { formatLongDate } from "@/lib/format";
import { formatGameDate, formatKickoff, formatRecord, matchupPrefix, nextGame, record } from "@/lib/schedule";

export default function HomePage() {
  const [lead, ...rest] = articles;
  const seasonRecord = formatRecord(record(regularSeason));
  const upcoming = nextGame(regularSeason);

  return (
    <>
      {/* Start the ribbon three games before the next one so the upcoming game is in view. */}
      <ScheduleStrip
        games={regularSeason.slice(
          Math.max(0, (upcoming ? regularSeason.indexOf(upcoming) : regularSeason.length) - 3),
        )}
      />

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
              (NFC) East division, and play their home games at Lincoln Financial Field.
            </p>
            <p>
              The Eagles have won five NFL championships: 1948, 1949 and 1960, plus Super Bowl LII (41-33 over New
              England in February 2018) and Super Bowl LIX (40-22 over Kansas City in February 2025). Head coach{" "}
              {HEAD_COACH ?? "Nick Sirianni"}, hired in 2021, has led the team to two Super Bowl appearances.
            </p>
            <p>
              The {SEASON} season has been a battle. With quarterback Jalen Hurts on injured reserve, the Eagles sit at{" "}
              {seasonRecord}
              {upcoming && (
                <>
                  {" "}
                  heading into Week {upcoming.week} {matchupPrefix(upcoming)} the {getTeam(upcoming.opponent).location}{" "}
                  {getTeam(upcoming.opponent).name} ({formatGameDate(upcoming)}, {formatKickoff(upcoming)} ET)
                </>
              )}
              .
            </p>
          </div>
        </div>
        <aside className="self-start rounded-sm bg-midnight p-6 text-white">
          <h2 className="text-2xl">By the Numbers</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4">
            {[
              [seasonRecord, `${SEASON} record`],
              ["5", "NFL titles (incl. SB LII & LIX)"],
              ["1933", "Founded"],
              ["NFC East", "Division"],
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
