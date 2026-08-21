import { calcPage } from "@/data/site";

/** Fills the sixth cell of the five card calculator grid. */
export function CalcPromo() {
  return (
    <div className="flex h-full flex-col justify-center rounded-[20px] bg-brandDeep p-7 lg:p-8">
      <p className="font-data text-[11px] uppercase tracking-[0.2em] text-brandLite">
        {calcPage.promo.eyebrow}
      </p>
      <h3 className="mt-4 font-display text-[1.45rem] leading-snug text-paper text-balance">
        {calcPage.promo.heading}
      </h3>
      <span aria-hidden="true" className="mt-5 block h-px w-full bg-paper/20" />
      <p className="mt-5 text-[14.5px] leading-[1.65] text-paper/80">{calcPage.promo.body}</p>
      <p className="mt-4 text-[14.5px] leading-[1.65] text-paper/80">{calcPage.promo.closing}</p>
    </div>
  );
}
