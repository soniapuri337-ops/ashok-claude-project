import { Link } from "@tanstack/react-router";
import { Hairline, Reveal, SplitHeading } from "@/components/Primitives";
import { CountUp } from "@/components/CountUp";

export type MastheadStat = { figure: string; label: string };
export type MastheadPanel = {
  label: string;
  lead: string;
  items: { k: string; v: string }[];
  foot: string;
};

/** Splits "1988", "30+" or "8" into a number to animate and a suffix to keep. */
function splitFigure(figure: string) {
  const m = figure.match(/^(\d+)(.*)$/);
  if (!m) return { value: null as number | null, suffix: figure, pad: 1 };
  return { value: Number(m[1]), suffix: m[2] ?? "", pad: m[1]!.length };
}

export function Masthead({
  breadcrumb,
  eyebrow,
  heading,
  line,
  stats,
  panel,
}: {
  breadcrumb: string;
  eyebrow: string;
  heading: string;
  line: string;
  stats?: MastheadStat[];
  panel?: MastheadPanel;
}) {
  return (
    <section className="masthead relative overflow-hidden">
      {/* Two soft washes and a hairline grid. Enough texture that the page
          does not open on flat colour, quiet enough that the type still leads. */}
      <span aria-hidden="true" className="masthead-wash" />
      <span aria-hidden="true" className="masthead-grid" />

      <div className="container-site relative pb-16 pt-12 lg:pb-20 lg:pt-16">
        <nav
          aria-label="Breadcrumb"
          className="font-data text-[11px] uppercase tracking-[0.2em] text-muted2"
        >
          <Link to="/" className="transition-colors hover:text-brand">
            Home
          </Link>
          <span className="px-2" aria-hidden="true">
            /
          </span>
          <span className="text-brand">{breadcrumb}</span>
        </nav>

        <div className={panel ? "mt-7 grid gap-12 lg:grid-cols-12 lg:gap-16" : "mt-7"}>
          <div className={panel ? "lg:col-span-7" : ""}>
            <p className="eyebrow">{eyebrow}</p>

            <div className="mt-5 max-w-4xl">
              <SplitHeading text={heading} level={1} className="h1" />
            </div>

            <Reveal delay={0.1} className="mt-7">
              <p className="prose-line max-w-2xl">{line}</p>
            </Reveal>

            {panel ? null : (
              <div className="mt-9">
                <Hairline />
              </div>
            )}
          </div>

          {panel ? (
            <Reveal delay={0.16} className="lg:col-span-5">
              <div className="mast-panel">
                <p className="font-data text-[10px] uppercase tracking-[0.22em] text-gold">
                  {panel.label}
                </p>
                <p className="mt-4 font-display text-[1.3rem] italic leading-snug text-brandDeep text-balance">
                  {panel.lead}
                </p>
                <dl className="mt-6 border-t border-line">
                  {panel.items.map((it) => (
                    <div key={it.k} className="mast-row">
                      <dt className="font-data text-[10.5px] uppercase tracking-[0.14em] text-brandLite">
                        {it.k}
                      </dt>
                      <dd className="text-[14px] leading-snug text-inkSoft">{it.v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 flex items-center gap-2.5 text-[12.5px] text-muted2">
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-gold" />
                  {panel.foot}
                </p>
              </div>
            </Reveal>
          ) : null}
        </div>

        {stats?.length ? (
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-9 sm:grid-cols-4">
            {stats.map((s, n) => {
              const { value, suffix, pad } = splitFigure(s.figure);
              return (
                <Reveal key={s.label} delay={0.15 + n * 0.08}>
                  <div className="stat-cell">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <span className="stat-figure">
                        {value === null ? (
                          s.figure
                        ) : (
                          <>
                            <CountUp to={value} pad={pad} duration={1400} />
                            {suffix}
                          </>
                        )}
                      </span>
                      <span aria-hidden="true" className="stat-rule" />
                      <span className="stat-label">{s.label}</span>
                    </dd>
                  </div>
                </Reveal>
              );
            })}
          </dl>
        ) : null}
      </div>
    </section>
  );
}
