import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { areas, consultBand, nav, partners, site } from "@/data/site";
import { Eyebrow, Reveal, SplitHeading } from "@/components/Primitives";

export function ConsultBand() {
  return (
    // Paper, not teal. It used to be the same brandDeep as the footer directly
    // below it, so the two ran together as one dark slab and the call to action
    // lost all separation. A light band gives it its own weight on the page.
    <section className="relative overflow-hidden border-t border-line bg-paper">
      <div className="container-site relative py-16 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-data text-[11px] uppercase tracking-[0.2em] text-gold">
              {consultBand.eyebrow}
            </p>
            <div className="mt-5">
              <SplitHeading text={consultBand.heading} className="h2 max-w-3xl" />
            </div>
            <span aria-hidden="true" className="mt-7 block h-px w-24 bg-gold" />
            <Reveal delay={0.1} className="mt-7">
              <p className="max-w-xl font-display text-[1.4rem] italic leading-snug text-brandDeep">
                {consultBand.line}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[22px] border border-line bg-mist p-8 lg:p-9">
              <p className="font-data text-[10.5px] uppercase tracking-[0.18em] text-muted2">
                Two ways to start
              </p>

              <Link to="/contact" className="btn btn-primary mt-6 w-full justify-center">
                {consultBand.cta}
              </Link>

              <div className="my-6 flex items-center gap-4">
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
                <span className="font-data text-[10.5px] uppercase tracking-[0.18em] text-muted2">
                  or
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-line" />
              </div>

              <a
                href={site.phoneHref}
                className="group flex items-center justify-between gap-4 rounded-[14px] border border-line bg-paper px-5 py-4 transition-colors duration-300 hover:border-brand"
              >
                <span>
                  <span className="block font-data text-[10.5px] uppercase tracking-[0.18em] text-muted2">
                    Call directly
                  </span>
                  <span className="mt-1 block text-[17px] font-medium text-ink">{site.phone}</span>
                </span>
                <Phone size={18} aria-hidden="true" className="shrink-0 text-brand" />
              </a>

              <p className="mt-5 text-[13px] leading-relaxed text-muted2">
                The first conversation costs nothing and commits you to nothing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const year = new Date().getFullYear();

  return (
    <>
      {pathname === "/contact" || pathname === "/watch-and-learn" ? null : <ConsultBand />}
      <footer className="bg-brandDeep text-paper/80">
        <div className="container-site py-20">
          <div className="grid gap-12 lg:grid-cols-4">
            <div>
              <span className="inline-flex rounded-[14px] bg-paper p-3">
                <img
                  src={site.logo}
                  alt={`${site.name}, ${site.tagline}`}
                  width={220}
                  height={44}
                  className="h-10 w-auto"
                  loading="lazy"
                  decoding="async"
                />
              </span>
              <p className="mt-6 text-[15px] leading-relaxed text-paper/80">
                Certified Financial Planner, Chartered Financial Consultant and Chartered Life
                Underwriter. A non practicing Certified Public Accountant with a Chartered
                Accountant background, and over thirty years in financial services.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.credentials.map((c) => (
                  <li key={c} className="chip-onDark">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-data text-[11px] uppercase tracking-[0.2em] text-brandLite">
                Pages
              </h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {nav.pages.map((p) => (
                  <li key={p.to}>
                    <Link to={p.to} className="transition-colors hover:text-paper">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-data text-[11px] uppercase tracking-[0.2em] text-brandLite">
                Services
              </h2>
              <ul className="mt-5 space-y-3 text-[15px]">
                {areas.map((a) => (
                  <li key={a.anchor}>
                    <Link
                      to="/services"
                      hash={a.anchor}
                      className="transition-colors hover:text-paper"
                    >
                      {a.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-data text-[11px] uppercase tracking-[0.2em] text-brandLite">
                Contact
              </h2>
              <ul className="mt-5 space-y-4 text-[15px]">
                <li className="flex items-start gap-3">
                  <Phone size={16} className="mt-1 shrink-0" aria-hidden="true" />
                  <a href={site.phoneHref} className="transition-colors hover:text-paper">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="mt-1 shrink-0" aria-hidden="true" />
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-paper">
                    {site.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="mt-1 shrink-0" aria-hidden="true" />
                  <span>{site.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Linkedin size={16} className="mt-1 shrink-0" aria-hidden="true" />
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-paper"
                  >
                    LinkedIn profile, opens in a new window
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* replace with compliance approved language before launch */}
          <div className="footer-close mt-16">
            <p className="font-data text-[10px] uppercase tracking-[0.22em] text-sand">
              Important disclosure
            </p>
            <p className="mt-4 max-w-4xl text-[12.5px] leading-relaxed text-paper/58">
              {site.disclosure}
            </p>
          </div>

          <div className="mt-10 border-t border-paper/12 pt-9">
            <p className="font-data text-[10px] uppercase tracking-[0.22em] text-paper/40">
              Affiliations
            </p>
            <ul className="mt-5 grid gap-px overflow-hidden rounded-[16px] border border-paper/12 bg-paper/12 sm:grid-cols-2 lg:grid-cols-4">
              {partners.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="partner-cell"
                  >
                    <span className="partner-name">{p.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" className="partner-arrow" />
                    <span className="sr-only">, opens in a new window</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-paper/12 pt-8 text-[12.5px] text-paper/50 md:flex-row md:items-center md:justify-between">
            <p>
              Copyright {year} {site.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-sand" />
              <span className="font-data text-[10px] uppercase tracking-[0.2em]">
                {site.tagline}
              </span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export { Eyebrow };
