type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-14 pt-20 sm:pb-18 sm:pt-24">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(240,179,35,0.28),transparent_32%),radial-gradient(circle_at_top_right,rgba(11,47,107,0.2),transparent_34%),linear-gradient(180deg,#ffffff_0%,#f3f8ff_100%)]" />
      <div className="container-shell">
        <div className="max-w-3xl">
          <p className="inline-flex rounded-full border border-[rgba(11,47,107,0.12)] bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-blue)]">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-8 text-slate-600 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
