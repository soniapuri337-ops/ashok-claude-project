import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { areas, nav, site } from "@/data/site";
import { useScrollY } from "@/hooks/useReveal";

type Group = "services" | "insights" | null;

export function Header() {
  const scrollY = useScrollY();
  const [open, setOpen] = useState<Group>(null);
  const [mobile, setMobile] = useState(false);
  const [acc, setAcc] = useState<Group>(null);
  const [progress, setProgress] = useState(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
  }, [scrollY]);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    const onResize = () => setMobile(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    if (mobile && headerRef.current) {
      const rect = headerRef.current.getBoundingClientRect();
      document.documentElement.style.setProperty("--header-bottom", `${rect.bottom}px`);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-50">
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full origin-left"
          style={{
            transform: `scaleX(${progress})`,
            background: "linear-gradient(to right, #0e4a63, #4fa9c9)",
          }}
        />
      </div>

      <div className="utility-bar">
        <div className="container-site flex h-10 items-center justify-between gap-6 text-[12.5px]">
          <p className="hidden items-center gap-3 md:flex">
            <span aria-hidden="true" className="utility-dot" />
            <span className="font-data text-[10.5px] uppercase tracking-[0.22em] text-sand">
              {site.tagline}
            </span>
          </p>

          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
            <a href={site.phoneHref} className="utility-link">
              <Phone size={13} aria-hidden="true" className="text-sand" />
              <span>{site.phone}</span>
            </a>
            <span aria-hidden="true" className="hidden h-4 w-px bg-paper/20 sm:block" />
            <a href={`mailto:${site.email}`} className="utility-link">
              <Mail size={13} aria-hidden="true" className="text-sand" />
              <span className="hidden sm:inline">{site.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
            <span aria-hidden="true" className="hidden h-4 w-px bg-paper/20 lg:block" />
            <span className="hidden items-center gap-2 lg:flex">
              <MapPin size={13} aria-hidden="true" className="text-sand" />
              <span className="text-paper/70">Elkhart, Indiana</span>
            </span>
          </div>
        </div>
      </div>

      <div
        className="bg-paper/90 backdrop-blur-md backdrop-saturate-150"
        style={{ borderBottom: scrollY > 20 ? "1px solid #e1e9f1" : "1px solid transparent" }}
        onMouseLeave={() => setOpen(null)}
      >
        <div className="container-site flex h-[72px] items-center justify-between gap-6">
          <Link to="/" className="shrink-0" aria-label={`${site.name}, home`}>
            <img
              src={site.logo}
              alt={`${site.name}, ${site.tagline}`}
              width={220}
              height={44}
              className="h-11 w-auto"
            />
          </Link>

          <nav className="hidden items-center gap-8 xl:flex" aria-label="Main">
            <Link
              to="/"
              className="nav-underline text-[13.5px] font-medium whitespace-nowrap"
              data-active={isActive("/")}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="nav-underline text-[13.5px] font-medium whitespace-nowrap"
              data-active={isActive("/about")}
            >
              About
            </Link>

            <div className="relative">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open === "services"}
                onClick={() => setOpen(open === "services" ? null : "services")}
                onMouseEnter={() => setOpen("services")}
                className="nav-underline flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap"
                data-active={isActive("/services")}
              >
                Services <ChevronDown size={14} aria-hidden="true" />
              </button>
              {open === "services" ? (
                <div
                  className="absolute left-1/2 top-[calc(100%+18px)] w-[560px] -translate-x-1/2 rounded-[20px] border border-line bg-paper p-5 shadow-[0_2px_6px_rgba(16,38,58,.05),0_30px_64px_rgba(16,38,58,.10)]"
                  style={{ animation: "none" }}
                >
                  <ul className="grid grid-cols-2 gap-1">
                    {areas.map((a) => (
                      <li key={a.anchor}>
                        <Link
                          to="/services"
                          hash={a.anchor}
                          className="flex items-start gap-3 rounded-[14px] p-3 transition-colors hover:bg-mist"
                        >
                          <span className="mt-[2px] flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-sky font-data text-[11px] text-brandDeep">
                            {a.num}
                          </span>
                          <span>
                            <span className="block text-[13.5px] font-medium text-ink">
                              {a.name}
                            </span>
                            <span className="block text-[12px] text-muted2">{a.descriptor}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 border-t border-line pt-3">
                    <Link to="/services" className="text-[13px] font-medium text-brand">
                      All eight areas
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="relative">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={open === "insights"}
                onClick={() => setOpen(open === "insights" ? null : "insights")}
                onMouseEnter={() => setOpen("insights")}
                className="nav-underline flex items-center gap-1 text-[13.5px] font-medium whitespace-nowrap"
                data-active={nav.insights.some((i) => isActive(i.to))}
              >
                Insights <ChevronDown size={14} aria-hidden="true" />
              </button>
              {open === "insights" ? (
                <div className="absolute left-1/2 top-[calc(100%+18px)] w-56 -translate-x-1/2 rounded-[14px] border border-line bg-paper p-2 shadow-[0_2px_6px_rgba(16,38,58,.05),0_30px_64px_rgba(16,38,58,.10)]">
                  {nav.insights.map((i) => (
                    <Link
                      key={i.to}
                      to={i.to}
                      className="block rounded-[10px] px-3 py-2 text-[13.5px] transition-colors hover:bg-mist"
                    >
                      {i.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>

            <Link
              to="/career"
              className="nav-underline text-[13.5px] font-medium whitespace-nowrap"
              data-active={isActive("/career")}
            >
              Career
            </Link>
            <Link
              to="/contact"
              className="nav-underline text-[13.5px] font-medium whitespace-nowrap"
              data-active={isActive("/contact")}
            >
              Contact
            </Link>
          </nav>

          <Link to="/contact" className="btn btn-primary hidden xl:inline-flex">
            Book a consultation
          </Link>

          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line xl:hidden"
            aria-expanded={mobile}
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobile ? (
        <div
          className="mobile-nav fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-paper xl:hidden"
          style={{ top: "var(--header-bottom, 108px)" }}
        >
          <div className="container-site pb-10 pt-6">
            <ul>
              {[
                { label: "Home", to: "/" },
                { label: "About", to: "/about" },
              ].map((l, i) => (
                <li key={l.to} className="mnav-item" style={{ ["--i" as string]: i }}>
                  <Link
                    to={l.to}
                    className="mnav-link"
                    data-active={isActive(l.to)}
                    onClick={() => setMobile(false)}
                  >
                    <span className="mnav-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="flex-1">{l.label}</span>
                    <ArrowUpRight size={17} aria-hidden="true" className="mnav-arrow" />
                  </Link>
                </li>
              ))}

              <li className="mnav-item" style={{ ["--i" as string]: 2 }}>
                <button
                  type="button"
                  className="mnav-link w-full text-left"
                  aria-expanded={acc === "services"}
                  onClick={() => setAcc(acc === "services" ? null : "services")}
                >
                  <span className="mnav-num">03</span>
                  <span className="flex-1">Services</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-brandLite transition-transform duration-300 ${
                      acc === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-400"
                  style={{ gridTemplateRows: acc === "services" ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <ul className="mnav-sub">
                      {areas.map((a) => (
                        <li key={a.anchor}>
                          <Link
                            to="/services"
                            hash={a.anchor}
                            className="mnav-sublink"
                            onClick={() => setMobile(false)}
                          >
                            <span className="mnav-subnum">{a.num}</span>
                            {a.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>

              <li className="mnav-item" style={{ ["--i" as string]: 3 }}>
                <button
                  type="button"
                  className="mnav-link w-full text-left"
                  aria-expanded={acc === "insights"}
                  onClick={() => setAcc(acc === "insights" ? null : "insights")}
                >
                  <span className="mnav-num">04</span>
                  <span className="flex-1">Insights</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-brandLite transition-transform duration-300 ${
                      acc === "insights" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className="grid transition-all duration-400"
                  style={{ gridTemplateRows: acc === "insights" ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <ul className="mnav-sub">
                      {nav.insights.map((i) => (
                        <li key={i.to}>
                          <Link to={i.to} className="mnav-sublink" onClick={() => setMobile(false)}>
                            {i.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>

              {[
                { label: "Career", to: "/career" },
                { label: "Contact", to: "/contact" },
              ].map((l, i) => (
                <li key={l.to} className="mnav-item" style={{ ["--i" as string]: 4 + i }}>
                  <Link
                    to={l.to}
                    className="mnav-link"
                    data-active={isActive(l.to)}
                    onClick={() => setMobile(false)}
                  >
                    <span className="mnav-num">{String(5 + i).padStart(2, "0")}</span>
                    <span className="flex-1">{l.label}</span>
                    <ArrowUpRight size={17} aria-hidden="true" className="mnav-arrow" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mnav-item mt-8" style={{ ["--i" as string]: 6 }}>
              <Link
                to="/contact"
                className="btn btn-primary w-full justify-center"
                onClick={() => setMobile(false)}
              >
                Book a consultation
              </Link>

              <div className="mt-6 rounded-[16px] border border-line bg-mist p-5">
                <p className="font-data text-[10px] uppercase tracking-[0.18em] text-gold">
                  No cost, no obligation
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-3 flex items-center gap-3 text-[17px] font-medium text-ink"
                >
                  <Phone size={16} aria-hidden="true" className="text-brand" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 flex items-center gap-3 text-[14.5px] text-inkSoft"
                >
                  <Mail size={15} aria-hidden="true" className="text-brand" />
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
