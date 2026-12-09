import Link from "next/link";

export function SectionHeading({
  title,
  href,
  linkLabel = "View all",
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b-2 border-ink/10 pb-2">
      <h2 className="relative text-3xl after:absolute after:-bottom-[10px] after:left-0 after:h-0.5 after:w-full after:bg-kelly">
        {title}
      </h2>
      {href && (
        <Link
          href={href}
          className="font-display text-sm font-semibold tracking-widest text-midnight uppercase hover:text-kelly"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}
