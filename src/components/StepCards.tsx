import { useState, type FormEvent } from "react";
import { CalendarCheck } from "lucide-react";
import { about, site, stepForm } from "@/data/site";
import { Reveal } from "@/components/Primitives";
import { Modal } from "@/components/Modal";

export function StepCards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  const step = openIndex === null ? null : about.steps[openIndex]!;

  const close = () => {
    setOpenIndex(null);
    setSent(false);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!step) return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [
      `Step: ${step.num}. ${step.title}`,
      "",
      `Reply to: ${get("email")}`,
      `Preferred day: ${get("day") || "no preference"}`,
      `Preferred time: ${get("time")}`,
      "",
      get("note") ? `Notes: ${get("note")}` : "Notes: none given",
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Meeting request: ${step.title}`,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <ul className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
        {about.steps.map((s, n) => (
          <Reveal as="li" key={s.num} delay={n * 0.06} className="h-full">
            <button
              type="button"
              onClick={() => setOpenIndex(n)}
              className="card-flat group relative flex h-full w-full flex-col overflow-hidden p-7 text-left transition-transform duration-300 hover:-translate-y-1"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100"
              />
              <span className="tabular font-display text-[2.4rem] leading-none text-brandLite transition-colors duration-300 group-hover:text-brand">
                {s.num}
              </span>
              <span className="h3 mt-4 block min-h-[2.5em] leading-[1.25] text-balance">
                {s.title}
              </span>
              <span className="mt-3 block text-[15px] leading-[1.68] text-inkSoft">{s.body}</span>
              <span className="mt-auto block w-full pt-7">
                <span className="block h-px w-full bg-line" />
                <span className="mt-3 flex items-center justify-between gap-3">
                  <span className="font-data text-[10.5px] uppercase tracking-[0.18em] text-muted2">
                    {s.tag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12.5px] font-medium text-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <CalendarCheck size={13} aria-hidden="true" />
                    Book
                  </span>
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </ul>

      <Modal
        open={step !== null}
        onClose={close}
        title={step ? `${step.num}. ${step.title}` : ""}
        eyebrow={stepForm.eyebrow}
      >
        {step ? (
          <>
            <p className="prose-line mt-5 text-[15.5px]">{step.detail}</p>

            {sent ? (
              <p
                role="status"
                aria-live="polite"
                className="mt-7 border-t border-line pt-6 text-[15.5px] text-ink"
              >
                {stepForm.sent}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="mt-7 border-t border-line pt-6">
                <p className="text-[14.5px] text-inkSoft">{stepForm.line}</p>

                <div className="mt-5">
                  <label htmlFor="step-email" className="label">
                    {stepForm.emailLabel}
                  </label>
                  <input
                    id="step-email"
                    name="email"
                    type="email"
                    required
                    aria-required="true"
                    autoComplete="email"
                    spellCheck={false}
                    placeholder={stepForm.emailPlaceholder}
                    className="field"
                  />
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="step-day" className="label">
                      {stepForm.dayLabel}
                    </label>
                    <input id="step-day" name="day" type="date" min={today} className="field" />
                  </div>
                  <div>
                    <label htmlFor="step-time" className="label">
                      {stepForm.timeLabel}
                    </label>
                    <select id="step-time" name="time" className="field bg-paper text-ink">
                      {stepForm.times.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="step-note" className="label">
                    {stepForm.noteLabel}
                  </label>
                  <textarea
                    id="step-note"
                    name="note"
                    rows={3}
                    placeholder={stepForm.notePlaceholder}
                    className="field resize-none"
                  />
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row-reverse">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">
                    {stepForm.submit}
                  </button>
                  <button type="button" onClick={close} className="btn btn-ghost w-full sm:w-auto">
                    {stepForm.cancel}
                  </button>
                </div>
              </form>
            )}
          </>
        ) : null}
      </Modal>
    </>
  );
}
