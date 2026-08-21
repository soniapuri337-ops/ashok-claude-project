import { home } from "@/data/site";
import { Hairline, Reveal, SplitHeading } from "@/components/Primitives";
import { CountUp } from "@/components/CountUp";
import { useReveal } from "@/hooks/useReveal";

/**
 * The thesis, drawn. Teal is what the system takes, gold is what stays with
 * the client. No figures are labelled with percentages because none of them
 * are real, and an invented number on an advisory site is a compliance problem.
 */
export function KeepChart() {
  const { ref, revealed } = useReveal<HTMLDivElement>();

  return (
    <div className="container-site">
      <div className="mx-auto max-w-[900px] text-center">
        <p className="eyebrow">{home.chart.eyebrow}</p>
        <div className="mt-4">
          <SplitHeading text={home.chart.heading} />
        </div>
        <div className="mt-6">
          <Hairline />
        </div>
      </div>

      <div ref={ref} className="mx-auto mt-10 max-w-[940px]">
        <div className="grid gap-5 sm:grid-cols-2">
          {home.chart.bars.map((bar, i) => {
            const keeps = 100 - bar.segment;
            return (
              <div
                key={bar.label}
                className={`rounded-[20px] border p-7 transition-colors duration-500 lg:p-9 ${
                  i === 1
                    ? "border-[color-mix(in_srgb,var(--color-gold)_45%,transparent)] bg-paper"
                    : "border-line bg-paper/60"
                }`}
              >
                <p className="font-data text-[11px] uppercase tracking-[0.2em] text-muted2">
                  {bar.label}
                </p>

                <p className="mt-5 flex items-baseline gap-2">
                  <span
                    className={`font-display text-[3.4rem] leading-none ${
                      i === 1 ? "text-gold" : "text-brandDeep"
                    }`}
                  >
                    <CountUp to={keeps} />
                  </span>
                  <span className="font-data text-[12px] uppercase tracking-[0.16em] text-muted2">
                    kept
                  </span>
                </p>

                {/* The bar reads left to right as the year does: what leaves
                    first, then what is still yours at the end of it. */}
                <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-sky">
                  <span
                    aria-hidden="true"
                    className="h-full bg-brandDeep"
                    style={{
                      width: `${bar.segment}%`,
                      transform: `scaleX(${revealed ? 1 : 0})`,
                      transformOrigin: "left",
                      transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className={`h-full flex-1 ${i === 1 ? "bg-gold" : "bg-brandLite/45"}`}
                    style={{
                      transform: `scaleX(${revealed ? 1 : 0})`,
                      transformOrigin: "right",
                      transition: "transform 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.15s",
                    }}
                  />
                </div>

                <dl className="mt-5 flex items-center justify-between text-[12px]">
                  <div className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-brandDeep" />
                    <dt className="sr-only">Leaves</dt>
                    <dd className="text-muted2">{home.chart.segmentLabel}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${i === 1 ? "bg-gold" : "bg-brandLite/60"}`}
                    />
                    <dt className="sr-only">Stays</dt>
                    <dd className={i === 1 ? "font-medium text-gold" : "text-muted2"}>
                      Stays with you
                    </dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-8">
          <p className="mx-auto max-w-2xl text-center text-[13.5px] leading-relaxed text-muted2">
            {home.chart.caption}
          </p>
        </Reveal>
      </div>
    </div>
  );
}
