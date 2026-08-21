import { useEffect, useState, type FormEvent } from "react";
import { exitOffer, site } from "@/data/site";
import { Modal } from "@/components/Modal";

const KEY = "as-exit-offer-shown";

/**
 * Opens once, when the visitor has actually read to the bottom of a page.
 * Not a timed interruption: someone who has reached the end has earned the ask,
 * and someone who bounced in three seconds has not.
 */
export function ExitOffer() {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    if (window.matchMedia("(max-width: 480px)").matches === false) {
      // desktop and tablet use the same rule, kept explicit for clarity
    }

    let ticking = false;
    const check = () => {
      ticking = false;
      const scrolled = window.scrollY + window.innerHeight;
      const total = document.documentElement.scrollHeight;
      if (total <= window.innerHeight + 200) return;
      if (scrolled / total < 0.92) return;
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
      setOpen(true);
      window.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(check);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `Name: ${get("name")}`,
      `Reply to: ${get("email")}`,
      "",
      get("note") ? `What they want to solve: ${get("note")}` : "No note given",
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      "Consultation request from the website",
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title={exitOffer.heading}
      eyebrow={exitOffer.eyebrow}
    >
      {sent ? (
        <p role="status" aria-live="polite" className="mt-5 text-[15.5px] text-ink">
          {exitOffer.sent}
        </p>
      ) : (
        <>
          <p className="prose-line mt-5 text-[15.5px]">{exitOffer.line}</p>

          <ul className="mt-6 space-y-2.5 border-y border-line py-5">
            {exitOffer.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-[14.5px] leading-snug text-inkSoft">
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-[5px] w-[5px] shrink-0 rotate-45 bg-gold"
                />
                {pt}
              </li>
            ))}
          </ul>

          <form onSubmit={onSubmit} className="mt-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="exit-name" className="label">
                  {exitOffer.nameLabel}
                </label>
                <input id="exit-name" name="name" required autoComplete="name" className="field" />
              </div>
              <div>
                <label htmlFor="exit-email" className="label">
                  {exitOffer.emailLabel}
                </label>
                <input
                  id="exit-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  spellCheck={false}
                  className="field"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="exit-note" className="label">
                {exitOffer.noteLabel}
              </label>
              <textarea
                id="exit-note"
                name="note"
                rows={3}
                placeholder={exitOffer.notePlaceholder}
                className="field resize-none"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
              <button type="submit" className="btn btn-primary w-full justify-center sm:w-auto">
                {exitOffer.submit}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="btn btn-ghost w-full justify-center sm:w-auto"
              >
                {exitOffer.cancel}
              </button>
            </div>

            <p className="mt-4 text-[12.5px] leading-relaxed text-muted2">{exitOffer.privacy}</p>
          </form>
        </>
      )}
    </Modal>
  );
}
