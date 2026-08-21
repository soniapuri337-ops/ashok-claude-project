import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { cookieBanner } from "@/data/site";

type Prefs = { analytics: boolean; marketing: boolean };
const KEY = "as-cookie-prefs";

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>({ analytics: true, marketing: false });

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) {
        const t = window.setTimeout(() => setOpen(true), 900);
        return () => window.clearTimeout(t);
      }
    } catch {
      /* storage blocked, stay quiet rather than nag on every load */
    }
    return;
  }, []);

  const save = (value: Prefs) => {
    try {
      localStorage.setItem(KEY, JSON.stringify({ ...value, at: new Date().toISOString() }));
    } catch {
      /* nothing to do, the choice simply is not remembered */
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div className="cookie-wrap" role="region" aria-label={cookieBanner.aria}>
      <div className="cookie-card">
        <div className="flex items-start gap-4">
          <span className="cookie-icon">
            <Cookie size={18} aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-data text-[10.5px] uppercase tracking-[0.18em] text-gold">
              {cookieBanner.eyebrow}
            </p>
            <p className="mt-2 font-display text-[1.15rem] leading-snug text-ink">
              {cookieBanner.heading}
            </p>
            <p className="mt-2 text-[14px] leading-relaxed text-inkSoft">{cookieBanner.line}</p>
          </div>
        </div>

        {custom ? (
          <div className="mt-5 space-y-3 border-t border-line pt-5">
            {cookieBanner.categories.map((c) => {
              const locked = c.key === "essential";
              const checked = locked ? true : prefs[c.key as keyof Prefs];
              return (
                <label
                  key={c.key}
                  className={`flex items-start gap-3 rounded-[12px] border border-line p-3.5 ${
                    locked ? "opacity-70" : "cursor-pointer transition-colors hover:border-brand"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    disabled={locked}
                    onChange={(e) =>
                      !locked && setPrefs((p) => ({ ...p, [c.key]: e.target.checked }) as Prefs)
                    }
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-brand)]"
                  />
                  <span>
                    <span className="block text-[14px] font-medium text-ink">
                      {c.name}
                      {locked ? (
                        <span className="ml-2 text-[11px] text-muted2">{cookieBanner.always}</span>
                      ) : null}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-muted2">
                      {c.body}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>
        ) : null}

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => save({ analytics: true, marketing: true })}
            className="btn btn-primary w-full justify-center sm:w-auto"
          >
            {cookieBanner.acceptAll}
          </button>

          {custom ? (
            <button
              type="button"
              onClick={() => save(prefs)}
              className="btn btn-ghost w-full justify-center sm:w-auto"
            >
              {cookieBanner.saveChoice}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setCustom(true)}
              className="btn btn-ghost w-full justify-center sm:w-auto"
            >
              {cookieBanner.customise}
            </button>
          )}

          <button
            type="button"
            onClick={() => save({ analytics: false, marketing: false })}
            className="w-full py-2 text-[13.5px] font-medium text-muted2 transition-colors hover:text-ink sm:ml-auto sm:w-auto"
          >
            {cookieBanner.essentialOnly}
          </button>
        </div>
      </div>
    </div>
  );
}
