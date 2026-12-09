import { Container } from "./Container";

/** Midnight-green title band used at the top of every inner page. */
export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-midnight via-midnight-dark to-midnight-deep text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 size-96 rotate-12 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(76_187_23/0.18)_14px_18px)]"
      />
      <Container className="relative py-12 sm:py-16">
        {eyebrow && (
          <p className="font-display text-sm font-semibold tracking-[0.3em] text-kelly uppercase">{eyebrow}</p>
        )}
        <h1 className="mt-1 text-5xl leading-none sm:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-white/80">{children}</div>}
      </Container>
    </div>
  );
}
