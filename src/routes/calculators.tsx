import { createFileRoute } from "@tanstack/react-router";
import { calcPage, mastheadPanels } from "@/data/site";
import { Masthead } from "@/components/Masthead";
import { CalcCards } from "@/components/CalcCards";
import { CalcPromo } from "@/components/CalcPromo";
import { Reveal } from "@/components/Primitives";

export const Route = createFileRoute("/calculators")({
  head: () => ({
    meta: [
      { title: "Financial Calculators | Ashok Sanghavi, CFP ChFC CLU" },
      {
        name: "description",
        content:
          "Investment, inflation, retirement savings, mortgage and income tax calculators, free and open in a new window.",
      },
      { property: "og:title", content: "Financial Calculators | Ashok Sanghavi, CFP ChFC CLU" },
      {
        property: "og:description",
        content:
          "Investment, inflation, retirement savings, mortgage and income tax calculators, free and open in a new window.",
      },
    ],
  }),
  component: Calculators,
});

function Calculators() {
  return (
    <>
      <Masthead
        breadcrumb={calcPage.breadcrumb}
        eyebrow={calcPage.eyebrow}
        heading={calcPage.h1}
        line={calcPage.line}
        panel={mastheadPanels.calculators}
      />

      <section className="section">
        <div className="container-site">
          <Reveal>
            <p className="max-w-3xl text-[19px] text-inkSoft">{calcPage.opening}</p>
          </Reveal>
          <div className="mt-12">
            <CalcCards promo={<CalcPromo />} />
          </div>
          <Reveal delay={0.1} className="mt-8">
            <p className="max-w-3xl text-[14px] text-muted2">{calcPage.note}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
